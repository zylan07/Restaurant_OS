import Reservation from '../models/Reservation.js';
import Table from '../models/Table.js';
import Restaurant from '../models/Restaurant.js';
import { RESERVATION_STATUS } from '../config/constants.js';
import { ApiError } from '../utils/ApiError.js';
import notificationService from './notificationService.js';
import { getIO } from '../socket/socket.js';
import { SOCKET_EVENTS } from '../socket/socketEvents.js';

class ReservationService {
  async getReservations(user, query = {}) {
    const { restaurant, status, date, page = 1, limit = 50 } = query;
    const filter = {};

    if (user?.role === 'Customer') {
      filter.customer = user._id;
    } else {
      const targetRestaurant = restaurant || (user?.role !== 'Super Admin' ? user?.restaurant : null);
      if (targetRestaurant) filter.restaurant = targetRestaurant;
    }

    if (status) filter.status = status;
    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      filter.reservationTime = { $gte: start, $lte: end };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [reservations, total] = await Promise.all([
      Reservation.find(filter)
        .populate('restaurant', 'name slug')
        .populate('customer', 'name email phone')
        .populate('table', 'tableNumber capacity floor')
        .sort({ reservationTime: 1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Reservation.countDocuments(filter),
    ]);

    return {
      reservations,
      meta: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
      },
    };
  }

  async getReservationById(id, user) {
    const reservation = await Reservation.findById(id)
      .populate('restaurant', 'name slug')
      .populate('customer', 'name email phone')
      .populate('table', 'tableNumber capacity floor');

    if (!reservation) {
      throw new ApiError(404, 'Reservation not found.');
    }

    if (user.role === 'Customer' && reservation.customer._id.toString() !== user._id.toString()) {
      throw new ApiError(403, 'Access denied. You can only view your own reservations.');
    }

    return reservation;
  }

  async createReservation(data, user) {
    const restaurantExists = await Restaurant.findById(data.restaurant);
    if (!restaurantExists) {
      throw new ApiError(404, 'Referenced restaurant not found.');
    }

    const reservationDate = new Date(data.reservationTime);
    if (isNaN(reservationDate.getTime())) {
      throw new ApiError(400, 'Invalid reservation time date string.');
    }

    if (data.table) {
      const table = await Table.findById(data.table);
      if (!table) {
        throw new ApiError(404, 'Referenced table not found.');
      }

      if (table.capacity < data.guests) {
        throw new ApiError(
          400,
          `Selected table capacity (${table.capacity}) is too small for ${data.guests} guests.`
        );
      }

      const twoHoursMs = 2 * 60 * 60 * 1000;
      const windowStart = new Date(reservationDate.getTime() - twoHoursMs);
      const windowEnd = new Date(reservationDate.getTime() + twoHoursMs);

      const overlapping = await Reservation.findOne({
        table: data.table,
        status: { $in: [RESERVATION_STATUS.PENDING, RESERVATION_STATUS.CONFIRMED] },
        reservationTime: { $gte: windowStart, $lte: windowEnd },
      });

      if (overlapping) {
        throw new ApiError(
          400,
          `Table #${table.tableNumber} is already reserved around ${reservationDate.toLocaleTimeString()}.`
        );
      }
    }

    const customerId = user.role === 'Customer' ? user._id : data.customer;
    if (!customerId) {
      throw new ApiError(400, 'Customer ID is required for reservation.');
    }

    const reservation = await Reservation.create({
      restaurant: data.restaurant,
      customer: customerId,
      table: data.table || null,
      reservationTime: reservationDate,
      guests: data.guests,
      status: RESERVATION_STATUS.PENDING,
      specialRequests: data.specialRequests || '',
    });

    await notificationService.createNotification({
      restaurant: data.restaurant,
      receiver: customerId,
      title: 'Reservation Request Received',
      message: `Reservation for ${data.guests} guest(s) on ${reservationDate.toLocaleDateString()} at ${reservationDate.toLocaleTimeString()} has been submitted.`,
      type: 'RESERVATION',
    });

    const populatedRes = await this.getReservationById(reservation._id, user);

    const io = getIO();
    if (io) {
      io.to(`restaurant:${data.restaurant}`).emit(SOCKET_EVENTS.RESERVATION_NEW, populatedRes);
      io.to(`user:${customerId}`).emit(SOCKET_EVENTS.RESERVATION_NEW, populatedRes);
    }

    return populatedRes;
  }

  async updateReservation(id, updateData, user) {
    const reservation = await Reservation.findById(id);
    if (!reservation) {
      throw new ApiError(404, 'Reservation not found for update.');
    }

    if (updateData.table || updateData.reservationTime || updateData.guests) {
      const targetTableId = updateData.table || reservation.table;
      const targetTime = updateData.reservationTime
        ? new Date(updateData.reservationTime)
        : reservation.reservationTime;
      const targetGuests = updateData.guests || reservation.guests;

      if (targetTableId) {
        const table = await Table.findById(targetTableId);
        if (!table) {
          throw new ApiError(404, 'Referenced table not found.');
        }

        if (table.capacity < targetGuests) {
          throw new ApiError(
            400,
            `Table capacity (${table.capacity}) is less than ${targetGuests} guests.`
          );
        }

        const twoHoursMs = 2 * 60 * 60 * 1000;
        const windowStart = new Date(targetTime.getTime() - twoHoursMs);
        const windowEnd = new Date(targetTime.getTime() + twoHoursMs);

        const overlapping = await Reservation.findOne({
          _id: { $ne: id },
          table: targetTableId,
          status: { $in: [RESERVATION_STATUS.PENDING, RESERVATION_STATUS.CONFIRMED] },
          reservationTime: { $gte: windowStart, $lte: windowEnd },
        });

        if (overlapping) {
          throw new ApiError(
            400,
            `Table #${table.tableNumber} is already reserved around ${targetTime.toLocaleTimeString()}.`
          );
        }
      }
    }

    const updated = await Reservation.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    const populatedRes = await this.getReservationById(updated._id, user);

    const io = getIO();
    if (io) {
      io.to(`restaurant:${reservation.restaurant}`).emit(SOCKET_EVENTS.RESERVATION_UPDATED, populatedRes);
      io.to(`user:${reservation.customer}`).emit(SOCKET_EVENTS.RESERVATION_UPDATED, populatedRes);
    }

    return populatedRes;
  }

  async deleteReservation(id, user) {
    const reservation = await Reservation.findByIdAndDelete(id);
    if (!reservation) {
      throw new ApiError(404, 'Reservation not found.');
    }

    const io = getIO();
    if (io) {
      io.to(`restaurant:${reservation.restaurant}`).emit(SOCKET_EVENTS.RESERVATION_CANCELLED, { id });
      io.to(`user:${reservation.customer}`).emit(SOCKET_EVENTS.RESERVATION_CANCELLED, { id });
    }

    return reservation;
  }
}

export default new ReservationService();
