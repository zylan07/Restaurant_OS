import Notification from '../models/Notification.js';
import { ApiError } from '../utils/ApiError.js';
import { getIO } from '../socket/socket.js';
import { SOCKET_EVENTS } from '../socket/socketEvents.js';

class NotificationService {
  /**
   * Internal helper to create a system notification & emit socket event
   */
  async createNotification({ restaurant, receiver = null, title, message, type = 'SYSTEM' }) {
    const notification = await Notification.create({
      restaurant: restaurant || null,
      receiver: receiver || null,
      title,
      message,
      type,
    });

    const io = getIO();
    if (io) {
      if (receiver) {
        io.to(`user:${receiver}`).emit(SOCKET_EVENTS.NOTIFICATION_NEW, notification);
      } else if (restaurant) {
        io.to(`restaurant:${restaurant}`).emit(SOCKET_EVENTS.NOTIFICATION_NEW, notification);
      }
    }

    return notification;
  }

  /**
   * Get notifications for a user / restaurant safely without undefined query errors
   */
  async getUserNotifications(user, query = {}) {
    const { isRead, limit = 50 } = query;

    const filterConditions = [{ receiver: user._id }];
    if (user.restaurant) {
      filterConditions.push({ receiver: null, restaurant: user.restaurant });
    } else if (user.role === 'Super Admin') {
      filterConditions.push({ receiver: null });
    }

    const filter = { $or: filterConditions };

    if (isRead !== undefined) {
      filter.isRead = isRead === 'true';
    }

    const notifications = await Notification.find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    const unreadCount = await Notification.countDocuments({
      ...filter,
      isRead: false,
    });

    return { notifications: notifications || [], unreadCount: unreadCount || 0 };
  }

  /**
   * Mark single notification as read
   */
  async markAsRead(id, user) {
    const notification = await Notification.findById(id);
    if (!notification) {
      throw new ApiError(404, 'Notification not found.');
    }

    notification.isRead = true;
    await notification.save();

    const io = getIO();
    if (io) {
      io.to(`user:${user._id}`).emit(SOCKET_EVENTS.NOTIFICATION_READ, { id: notification._id });
    }

    return notification;
  }

  /**
   * Mark all notifications as read for current user
   */
  async markAllAsRead(user) {
    const filterConditions = [{ receiver: user._id }];
    if (user.restaurant) {
      filterConditions.push({ receiver: null, restaurant: user.restaurant });
    }

    const filter = { $or: filterConditions, isRead: false };

    await Notification.updateMany(filter, { isRead: true });

    const io = getIO();
    if (io) {
      io.to(`user:${user._id}`).emit(SOCKET_EVENTS.NOTIFICATION_READ, { all: true });
    }

    return { success: true };
  }

  /**
   * Delete a notification
   */
  async deleteNotification(id, user) {
    const notification = await Notification.findByIdAndDelete(id);
    if (!notification) {
      throw new ApiError(404, 'Notification not found.');
    }
    return notification;
  }
}

export default new NotificationService();
