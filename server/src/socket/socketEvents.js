/**
 * Socket.IO Real-Time Event Constants for RestaurantOS
 */

export const SOCKET_EVENTS = Object.freeze({
  // Connection Events
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  ERROR: 'error',

  // Order Events
  ORDER_NEW: 'order:new',
  ORDER_ACCEPTED: 'order:accepted',
  ORDER_PREPARING: 'order:preparing',
  ORDER_READY: 'order:ready',
  ORDER_COMPLETED: 'order:completed',
  ORDER_CANCELLED: 'order:cancelled',
  ORDER_SERVED: 'order:served',

  // Table Events
  TABLE_OCCUPIED: 'table:occupied',
  TABLE_AVAILABLE: 'table:available',
  TABLE_RESERVED: 'table:reserved',

  // Inventory Events
  INVENTORY_LOW_STOCK: 'inventory:low-stock',
  INVENTORY_OUT_OF_STOCK: 'inventory:out-of-stock',

  // Reservation Events
  RESERVATION_NEW: 'reservation:new',
  RESERVATION_UPDATED: 'reservation:updated',
  RESERVATION_CANCELLED: 'reservation:cancelled',

  // Billing Events
  BILL_GENERATED: 'bill:generated',
  BILL_PAID: 'bill:paid',

  // Notification Events
  NOTIFICATION_NEW: 'notification:new',
  NOTIFICATION_READ: 'notification:read',
});
