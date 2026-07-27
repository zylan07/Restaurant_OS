import { z } from 'zod';

export const orderItemSchema = z.object({
  menuItem: z.string().min(1, 'Please select a menu item'),
  quantity: z.coerce.number().min(1, 'Quantity must be at least 1'),
  specialInstructions: z.string().optional(),
});

export const orderSchema = z.object({
  tableNumber: z.string().optional(),
  customerName: z.string().optional(),
  customerPhone: z.string().optional(),
  orderType: z.enum(['Dine-In', 'Takeout', 'Delivery']).default('Dine-In'),
  items: z.array(orderItemSchema).min(1, 'At least one order item is required'),
  notes: z.string().optional(),
  status: z.enum(['Pending', 'Accepted', 'Preparing', 'Ready', 'Served', 'Completed', 'Cancelled']).default('Pending'),
});

export const reservationSchema = z.object({
  customerName: z.string().min(2, 'Customer name is required'),
  customerPhone: z.string().min(6, 'Valid phone number is required'),
  customerEmail: z.string().email('Invalid email address').optional().or(z.literal('')),
  guests: z.coerce.number().min(1, 'At least 1 guest required'),
  tableNumber: z.string().optional(),
  reservationTime: z.string().min(1, 'Reservation date & time is required'),
  specialRequests: z.string().optional(),
  status: z.enum(['Pending', 'Confirmed', 'Seated', 'Completed', 'Cancelled']).default('Pending'),
});

export const inventorySchema = z.object({
  ingredientName: z.string().min(2, 'Ingredient name must be at least 2 characters'),
  quantity: z.coerce.number().min(0, 'Quantity cannot be negative'),
  unit: z.string().min(1, 'Measurement unit required (kg, lbs, liters, pcs)'),
  minimumStock: z.coerce.number().min(0, 'Minimum stock threshold required'),
  costPerUnit: z.coerce.number().min(0).optional(),
  category: z.string().optional(),
  supplier: z.string().optional(),
});

export const billSchema = z.object({
  orderId: z.string().min(1, 'Please select an active order'),
  taxAmount: z.coerce.number().min(0).default(0),
  discountAmount: z.coerce.number().min(0).default(0),
  paymentMethod: z.enum(['Cash', 'Credit Card', 'Debit Card', 'Mobile Pay']).default('Cash'),
  paymentStatus: z.enum(['Pending', 'Paid', 'Cancelled']).default('Pending'),
});
