import Order from '../models/Order.js';
import MenuItem from '../models/MenuItem.js';
import Table from '../models/Table.js';
import Restaurant from '../models/Restaurant.js';
import { ORDER_STATUS, TABLE_STATUS } from '../config/constants.js';
import { ApiError } from '../utils/ApiError.js';
import notificationService from './notificationService.js';
import { getIO } from '../socket/socket.js';
import { SOCKET_EVENTS } from '../socket/socketEvents.js';

class OrderService {
  async getOrders(user, query = {}) {
    const { restaurant, table, status, paymentStatus, page = 1, limit = 50 } = query;
    const filter = {};

    if (user?.role === 'Customer') {
      filter.customer = user._id;
    } else {
      const targetRestaurant = restaurant || (user?.role !== 'Super Admin' ? user?.restaurant : null);
      if (targetRestaurant) filter.restaurant = targetRestaurant;
    }

    if (table) filter.table = table;
    if (status) filter.status = status;
    if (paymentStatus) filter.paymentStatus = paymentStatus;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [orders, total] = await Promise.all([
      Order.find(filter)
        .populate('restaurant', 'name slug currency')
        .populate('table', 'tableNumber floor')
        .populate('customer', 'name email phone')
        .populate('waiter', 'name email')
        .populate('orderedItems.menuItem', 'name price image category')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Order.countDocuments(filter),
    ]);

    return {
      orders,
      meta: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
      },
    };
  }

  async getOrderById(id, user) {
    const order = await Order.findById(id)
      .populate('restaurant', 'name slug currency')
      .populate('table', 'tableNumber floor')
      .populate('customer', 'name email phone')
      .populate('waiter', 'name email')
      .populate('orderedItems.menuItem', 'name price image category');

    if (!order) {
      throw new ApiError(404, 'Order not found.');
    }

    if (user.role === 'Customer' && order.customer?._id.toString() !== user._id.toString()) {
      throw new ApiError(403, 'Access denied. You can only view your own orders.');
    }

    return order;
  }

  async createOrder(data, user) {
    const restaurantExists = await Restaurant.findById(data.restaurant);
    if (!restaurantExists) {
      throw new ApiError(404, 'Referenced restaurant not found.');
    }

    const menuItemIds = data.items.map((i) => i.menuItem);
    const menuItems = await MenuItem.find({ _id: { $in: menuItemIds } });

    const menuItemMap = new Map();
    menuItems.forEach((item) => menuItemMap.set(item._id.toString(), item));

    let computedTotal = 0;
    const processedItems = [];

    for (const itemInput of data.items) {
      const dbItem = menuItemMap.get(itemInput.menuItem.toString());
      if (!dbItem) {
        throw new ApiError(404, `Menu item '${itemInput.menuItem}' not found.`);
      }

      if (!dbItem.isAvailable) {
        throw new ApiError(
          400,
          `Dish '${dbItem.name}' is currently unavailable (86'd).`
        );
      }

      const itemTotal = dbItem.price * itemInput.quantity;
      computedTotal += itemTotal;

      processedItems.push({
        menuItem: dbItem._id,
        name: dbItem.name,
        quantity: itemInput.quantity,
        price: dbItem.price,
        notes: itemInput.notes || '',
      });
    }

    const customerId = user.role === 'Customer' ? user._id : data.customer || null;

    const order = await Order.create({
      restaurant: data.restaurant,
      table: data.table || null,
      customer: customerId,
      waiter: data.waiter || null,
      orderedItems: processedItems,
      totalAmount: computedTotal,
      status: ORDER_STATUS.PENDING,
      kitchenNotes: data.kitchenNotes || '',
      specialInstructions: data.specialInstructions || '',
    });

    if (data.table) {
      await Table.findByIdAndUpdate(data.table, {
        status: TABLE_STATUS.OCCUPIED,
        currentOrder: order._id,
      });

      const io = getIO();
      if (io) {
        io.to(`restaurant:${data.restaurant}`).emit(SOCKET_EVENTS.TABLE_OCCUPIED, {
          tableId: data.table,
          orderId: order._id,
        });
      }
    }

    await notificationService.createNotification({
      restaurant: data.restaurant,
      title: 'New Order Received',
      message: `New Order #${order._id.toString().slice(-6)} placed with ${processedItems.length} item(s).`,
      type: 'ORDER_UPDATE',
    });

    const populatedOrder = await this.getOrderById(order._id, user);

    const io = getIO();
    if (io) {
      io.to(`restaurant:${data.restaurant}`).emit(SOCKET_EVENTS.ORDER_NEW, populatedOrder);
      io.to('role:kitchen').emit(SOCKET_EVENTS.ORDER_NEW, populatedOrder);
    }

    return populatedOrder;
  }

  async updateOrder(id, updateData, user) {
    const order = await Order.findById(id);
    if (!order) {
      throw new ApiError(404, 'Order not found for update.');
    }

    const previousStatus = order.status;

    if (updateData.status) order.status = updateData.status;
    if (updateData.paymentStatus) order.paymentStatus = updateData.paymentStatus;
    if (updateData.waiter !== undefined) order.waiter = updateData.waiter;
    if (updateData.kitchenNotes !== undefined) order.kitchenNotes = updateData.kitchenNotes;
    if (updateData.specialInstructions !== undefined) order.specialInstructions = updateData.specialInstructions;

    await order.save();

    const populatedOrder = await this.getOrderById(order._id, user);
    const io = getIO();

    if (updateData.status && updateData.status !== previousStatus) {
      const eventMap = {
        [ORDER_STATUS.ACCEPTED]: SOCKET_EVENTS.ORDER_ACCEPTED,
        [ORDER_STATUS.PREPARING]: SOCKET_EVENTS.ORDER_PREPARING,
        [ORDER_STATUS.READY]: SOCKET_EVENTS.ORDER_READY,
        [ORDER_STATUS.SERVED]: SOCKET_EVENTS.ORDER_SERVED,
        [ORDER_STATUS.COMPLETED]: SOCKET_EVENTS.ORDER_COMPLETED,
        [ORDER_STATUS.CANCELLED]: SOCKET_EVENTS.ORDER_CANCELLED,
      };

      const socketEvent = eventMap[updateData.status];
      if (socketEvent && io) {
        io.to(`restaurant:${order.restaurant}`).emit(socketEvent, populatedOrder);
        if (order.customer) io.to(`user:${order.customer._id}`).emit(socketEvent, populatedOrder);
      }

      if (updateData.status === ORDER_STATUS.READY) {
        await notificationService.createNotification({
          restaurant: order.restaurant,
          receiver: order.waiter || order.customer || null,
          title: 'Order Ready for Pickup/Serving',
          message: `Order #${order._id.toString().slice(-6)} is READY from the kitchen!`,
          type: 'ORDER_UPDATE',
        });
      }
    }

    if (updateData.status === ORDER_STATUS.COMPLETED || updateData.status === ORDER_STATUS.CANCELLED) {
      if (order.table) {
        await Table.findByIdAndUpdate(order.table, {
          status: TABLE_STATUS.AVAILABLE,
          currentOrder: null,
        });

        if (io) {
          io.to(`restaurant:${order.restaurant}`).emit(SOCKET_EVENTS.TABLE_AVAILABLE, {
            tableId: order.table,
          });
        }
      }
    }

    return populatedOrder;
  }

  async deleteOrder(id, user) {
    const order = await Order.findByIdAndDelete(id);
    if (!order) {
      throw new ApiError(404, 'Order not found.');
    }

    const io = getIO();
    if (io) {
      io.to(`restaurant:${order.restaurant}`).emit(SOCKET_EVENTS.ORDER_CANCELLED, { id });
    }

    return order;
  }
}

export default new OrderService();
