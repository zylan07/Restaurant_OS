import mongoose from 'mongoose';
import { TABLE_STATUS } from '../config/constants.js';

const tableSchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: [true, 'Restaurant reference is required'],
      index: true,
    },
    tableNumber: {
      type: String,
      required: [true, 'Table number is required'],
      trim: true,
    },
    capacity: {
      type: Number,
      required: [true, 'Table capacity is required'],
      min: [1, 'Table capacity must be at least 1 person'],
    },
    floor: {
      type: String,
      trim: true,
      default: 'Ground Floor',
    },
    qrCodeUrl: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: {
        values: Object.values(TABLE_STATUS),
        message: '{VALUE} is not a valid table status',
      },
      default: TABLE_STATUS.AVAILABLE,
      index: true,
    },
    currentOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

tableSchema.index({ restaurant: 1, tableNumber: 1 }, { unique: true });

const Table = mongoose.model('Table', tableSchema);
export default Table;
