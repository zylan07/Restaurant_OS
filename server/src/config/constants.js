/**
 * System Enums and Constants for RestaurantOS
 */

export const ROLES = Object.freeze({
  CUSTOMER: 'Customer',
  WAITER: 'Waiter',
  KITCHEN: 'Kitchen Staff',
  KITCHEN_STAFF: 'Kitchen Staff',
  CASHIER: 'Cashier',
  RESTAURANT_ADMIN: 'Restaurant Admin',
  SUPER_ADMIN: 'Super Admin',
});

export const ORDER_STATUS = Object.freeze({
  PENDING: 'Pending',
  ACCEPTED: 'Accepted',
  PREPARING: 'Preparing',
  READY: 'Ready',
  SERVED: 'Served',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
});

export const PAYMENT_STATUS = Object.freeze({
  UNPAID: 'Unpaid',
  PAID: 'Paid',
  REFUNDED: 'Refunded',
});

export const PAYMENT_METHOD = Object.freeze({
  CASH: 'Cash',
  CARD: 'Card',
  UPI: 'UPI',
  NET_BANKING: 'Net Banking',
});

export const RESERVATION_STATUS = Object.freeze({
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  CANCELLED: 'Cancelled',
  COMPLETED: 'Completed',
});

export const INVENTORY_STATUS = Object.freeze({
  AVAILABLE: 'Available',
  LOW_STOCK: 'Low Stock',
  OUT_OF_STOCK: 'Out Of Stock',
});

export const TABLE_STATUS = Object.freeze({
  AVAILABLE: 'Available',
  OCCUPIED: 'Occupied',
  RESERVED: 'Reserved',
  MAINTENANCE: 'Maintenance',
});
