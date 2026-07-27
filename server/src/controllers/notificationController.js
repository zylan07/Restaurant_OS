import notificationService from '../services/notificationService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

class NotificationController {
  async getMyNotifications(req, res, next) {
    try {
      const result = await notificationService.getUserNotifications(req.user, req.query);
      return ApiResponse.success(res, 200, 'Notifications fetched successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async markAsRead(req, res, next) {
    try {
      const notification = await notificationService.markAsRead(req.params.id, req.user);
      return ApiResponse.success(res, 200, 'Notification marked as read', { notification });
    } catch (error) {
      next(error);
    }
  }

  async markAllAsRead(req, res, next) {
    try {
      await notificationService.markAllAsRead(req.user);
      return ApiResponse.success(res, 200, 'All notifications marked as read', null);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await notificationService.deleteNotification(req.params.id, req.user);
      return ApiResponse.success(res, 200, 'Notification deleted successfully', null);
    } catch (error) {
      next(error);
    }
  }
}

export default new NotificationController();
