import Bill from '../models/Bill.js';
import Order from '../models/Order.js';
import Restaurant from '../models/Restaurant.js';
import { PAYMENT_STATUS } from '../config/constants.js';
import { ApiError } from '../utils/ApiError.js';
import { getIO } from '../socket/socket.js';
import { SOCKET_EVENTS } from '../socket/socketEvents.js';

class BillService {
  async getBills(user = null, query = {}) {
    let actualUser = user;
    let actualQuery = query;

    if (user && !user._id && !user.role && typeof user === 'object') {
      actualQuery = user;
      actualUser = null;
    }

    const { restaurant, paymentStatus, paymentMethod, page = 1, limit = 50 } = actualQuery;
    const filter = {};

    const targetRestaurant = restaurant || (actualUser?.role !== 'Super Admin' ? actualUser?.restaurant : null);
    if (targetRestaurant) filter.restaurant = targetRestaurant;
    if (paymentStatus) filter.paymentStatus = paymentStatus;
    if (paymentMethod) filter.paymentMethod = paymentMethod;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [bills, total] = await Promise.all([
      Bill.find(filter)
        .populate('restaurant', 'name slug currency taxPercentage')
        .populate('order')
        .populate('customer', 'name email phone')
        .populate('cashier', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Bill.countDocuments(filter),
    ]);

    return {
      bills,
      meta: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
      },
    };
  }

  async getBillById(id) {
    const bill = await Bill.findById(id)
      .populate('restaurant', 'name slug currency taxPercentage')
      .populate({
        path: 'order',
        populate: [
          { path: 'table', select: 'tableNumber floor' },
          { path: 'orderedItems.menuItem', select: 'name price' },
        ],
      })
      .populate('customer', 'name email phone')
      .populate('cashier', 'name email');

    if (!bill) {
      throw new ApiError(404, 'Bill not found.');
    }
    return bill;
  }

  async generateBill(data, user) {
    const order = await Order.findById(data.order);
    if (!order) {
      throw new ApiError(404, 'Referenced order not found.');
    }

    const existingBill = await Bill.findOne({ order: data.order });
    if (existingBill) {
      throw new ApiError(400, 'Bill has already been generated for this order.');
    }

    const restaurant = await Restaurant.findById(order.restaurant);
    if (!restaurant) {
      throw new ApiError(404, 'Referenced restaurant not found.');
    }

    const subtotal = order.totalAmount;
    const taxRate = restaurant.taxPercentage || 0;
    const tax = parseFloat(((subtotal * taxRate) / 100).toFixed(2));
    const discount = parseFloat((data.discount || 0).toFixed(2));
    const finalAmount = Math.max(0, parseFloat((subtotal + tax - discount).toFixed(2)));

    const paymentStatus = data.paymentStatus || PAYMENT_STATUS.PAID;
    const cashierId = user.role !== 'Customer' ? user._id : null;

    const bill = await Bill.create({
      restaurant: order.restaurant,
      order: order._id,
      customer: order.customer || null,
      cashier: cashierId,
      subtotal,
      tax,
      discount,
      finalAmount,
      paymentMethod: data.paymentMethod || 'Cash',
      paymentStatus,
    });

    if (paymentStatus === PAYMENT_STATUS.PAID) {
      await Order.findByIdAndUpdate(order._id, {
        paymentStatus: PAYMENT_STATUS.PAID,
      });
    }

    const populatedBill = await this.getBillById(bill._id);

    const io = getIO();
    if (io) {
      io.to(`restaurant:${order.restaurant}`).emit(SOCKET_EVENTS.BILL_GENERATED, populatedBill);
      io.to('role:cashier').emit(SOCKET_EVENTS.BILL_GENERATED, populatedBill);

      if (paymentStatus === PAYMENT_STATUS.PAID) {
        io.to(`restaurant:${order.restaurant}`).emit(SOCKET_EVENTS.BILL_PAID, populatedBill);
      }
    }

    return populatedBill;
  }

  async updatePaymentStatus(id, { paymentStatus, paymentMethod }) {
    const bill = await Bill.findById(id);
    if (!bill) {
      throw new ApiError(404, 'Bill not found.');
    }

    if (paymentStatus) bill.paymentStatus = paymentStatus;
    if (paymentMethod) bill.paymentMethod = paymentMethod;

    await bill.save();

    if (paymentStatus === PAYMENT_STATUS.PAID) {
      await Order.findByIdAndUpdate(bill.order, {
        paymentStatus: PAYMENT_STATUS.PAID,
      });
    } else if (paymentStatus === PAYMENT_STATUS.REFUNDED) {
      await Order.findByIdAndUpdate(bill.order, {
        paymentStatus: PAYMENT_STATUS.REFUNDED,
      });
    }

    const populatedBill = await this.getBillById(bill._id);

    const io = getIO();
    if (io && paymentStatus === PAYMENT_STATUS.PAID) {
      io.to(`restaurant:${bill.restaurant._id}`).emit(SOCKET_EVENTS.BILL_PAID, populatedBill);
    }

    return populatedBill;
  }
}

export default new BillService();
