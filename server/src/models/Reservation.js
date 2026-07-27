import mongoose from 'mongoose';
import { RESERVATION_STATUS } from '../config/constants.js';

const reservationSchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: [true, 'Restaurant reference is required'],
      index: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Customer reference is required'],
      index: true,
    },
    table: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Table',
      default: null,
    },
    reservationTime: {
      type: Date,
      required: [true, 'Reservation date & time is required'],
      index: true,
    },
    guests: {
      type: Number,
      required: [true, 'Number of guests is required'],
      min: [1, 'Number of guests must be at least 1'],
    },
    status: {
      type: String,
      enum: {
        values: Object.values(RESERVATION_STATUS),
        message: '{VALUE} is not a valid reservation status',
      },
      default: RESERVATION_STATUS.PENDING,
      index: true,
    },
    specialRequests: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

reservationSchema.index({ restaurant: 1, reservationTime: 1 });
reservationSchema.index({ table: 1, reservationTime: 1, status: 1 });

const Reservation = mongoose.model('Reservation', reservationSchema);
export default Reservation;
