import mongoose from 'mongoose';
import { INVENTORY_STATUS } from '../config/constants.js';

const inventoryItemSchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: [true, 'Restaurant reference is required'],
      index: true,
    },
    ingredientName: {
      type: String,
      required: [true, 'Ingredient name is required'],
      trim: true,
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [0, 'Quantity cannot be negative'],
      default: 0,
    },
    unit: {
      type: String,
      required: [true, 'Measurement unit is required'],
      trim: true,
      lowercase: true,
    },
    minimumStock: {
      type: Number,
      required: [true, 'Minimum stock threshold is required'],
      min: [0, 'Minimum stock threshold cannot be negative'],
      default: 5,
    },
    currentStatus: {
      type: String,
      enum: {
        values: Object.values(INVENTORY_STATUS),
        message: '{VALUE} is not a valid inventory status',
      },
      default: INVENTORY_STATUS.AVAILABLE,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

inventoryItemSchema.index({ restaurant: 1, ingredientName: 1 }, { unique: true });
inventoryItemSchema.index({ restaurant: 1, currentStatus: 1 });

const InventoryItem = mongoose.model('InventoryItem', inventoryItemSchema);
export default InventoryItem;
