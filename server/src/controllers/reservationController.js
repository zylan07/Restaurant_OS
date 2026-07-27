import reservationService from '../services/reservationService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

class ReservationController {
  async getAll(req, res, next) {
    try {
      const result = await reservationService.getReservations(req.user, req.query);
      return ApiResponse.success(res, 200, 'Reservations fetched successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async getOne(req, res, next) {
    try {
      const reservation = await reservationService.getReservationById(req.params.id, req.user);
      return ApiResponse.success(res, 200, 'Reservation details fetched', { reservation });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const reservation = await reservationService.createReservation(req.body, req.user);
      return ApiResponse.success(res, 201, 'Reservation created successfully', { reservation });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const reservation = await reservationService.updateReservation(req.params.id, req.body, req.user);
      return ApiResponse.success(res, 200, 'Reservation updated successfully', { reservation });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await reservationService.deleteReservation(req.params.id, req.user);
      return ApiResponse.success(res, 200, 'Reservation deleted successfully', null);
    } catch (error) {
      next(error);
    }
  }
}

export default new ReservationController();
