import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: [true, 'Restaurant reference is required'],
      index: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      index: true,
      default: null,
    },
    title: {
      type: String,
      required: [true, 'Notification title is required'],
      trim: true,
    },
    message: {
      type: String,
      required: [true, 'Notification message is required'],
      trim: true,
    },
    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
    type: {
      type: String,
      enum: ['ORDER_UPDATE', 'KITCHEN_ALERT', 'CALL_WAITER', 'RESERVATION', 'SYSTEM'],
      default: 'ORDER_UPDATE',
    },
  },
  {
    timestamps: true,
  }
);

notificationSchema.index({ receiver: 1, isRead: 1 });
notificationSchema.index({ restaurant: 1, createdAt: -1 });

const Notification = mongoose.model('Notification', notificationSchema);
export default Notification;
