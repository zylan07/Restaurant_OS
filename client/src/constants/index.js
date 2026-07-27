/**
 * Application Constants
 */

export const ROLES = {
  SUPER_ADMIN: 'Super Admin',
  RESTAURANT_ADMIN: 'Restaurant Admin',
  KITCHEN_STAFF: 'Kitchen Staff',
  WAITER: 'Waiter',
  CASHIER: 'Cashier',
  CUSTOMER: 'Customer',
};

export const STORAGE_KEYS = {
  TOKEN: 'restaurant_os_token',
  USER: 'restaurant_os_user',
  THEME: 'restaurant_os_theme',
  RESTAURANT: 'restaurant_os_active_restaurant',
};

export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    GOOGLE: '/auth/google',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
    PROFILE: '/auth/profile',
  },
  RESTAURANTS: '/restaurants',
  TABLES: '/tables',
  MENU_CATEGORIES: '/menu-categories',
  MENU_ITEMS: '/menu-items',
  INVENTORY: '/inventory',
  ORDERS: '/orders',
  RESERVATIONS: '/reservations',
  BILLS: '/bills',
  NOTIFICATIONS: '/notifications',
  UPLOAD: {
    PROFILE: '/upload/profile',
    LOGO: '/upload/restaurant-logo',
    COVER: '/upload/restaurant-cover',
    MENU_ITEM: '/upload/menu-item',
  },
  AI: {
    CHAT: '/ai/chat',
    RECOMMEND: '/ai/recommend-menu',
    INVENTORY_ANALYSIS: '/ai/inventory-analysis',
    SALES_ANALYSIS: '/ai/sales-analysis',
    HEALTH: '/ai/restaurant-health',
  },
};

export const SOCKET_EVENTS = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  AUTHENTICATE: 'authenticate',
  JOIN_ROOM: 'join_room',
  LEAVE_ROOM: 'leave_room',

  // Order Events
  ORDER_NEW: 'order:new',
  ORDER_ACCEPTED: 'order:accepted',
  ORDER_PREPARING: 'order:preparing',
  ORDER_READY: 'order:ready',
  ORDER_SERVED: 'order:served',
  ORDER_COMPLETED: 'order:completed',
  ORDER_CANCELLED: 'order:cancelled',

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
};

export const ORDER_STATUS = {
  PENDING: 'Pending',
  ACCEPTED: 'Accepted',
  PREPARING: 'Preparing',
  READY: 'Ready',
  SERVED: 'Served',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

export const TABLE_STATUS = {
  AVAILABLE: 'Available',
  OCCUPIED: 'Occupied',
  RESERVED: 'Reserved',
  MAINTENANCE: 'Maintenance',
};
