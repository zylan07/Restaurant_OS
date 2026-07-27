import { io } from 'socket.io-client';

let socket = null;

const SOCKET_URL = import.meta.env.MODE === 'production'
  ? ''
  : (import.meta.env.VITE_SOCKET_URL || 'http://localhost:5001');

/**
 * Initializes and connects Socket.IO client instance
 * @param {string} token - JWT Auth Token
 */
export const connectSocket = (token) => {
  if (socket?.connected) return socket;

  socket = io(SOCKET_URL, {
    auth: { token },
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: 10,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    transports: ['websocket', 'polling'],
  });

  socket.on('connect', () => {
    console.log('[Socket.IO] Connected successfully:', socket.id);
  });

  socket.on('connect_error', (error) => {
    console.warn('[Socket.IO] Connection error:', error.message);
  });

  socket.on('disconnect', (reason) => {
    console.log('[Socket.IO] Disconnected:', reason);
  });

  return socket;
};

/**
 * Disconnects active Socket.IO connection
 */
export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

/**
 * Gets current Socket.IO instance
 */
export const getSocket = () => socket;

export default {
  connectSocket,
  disconnectSocket,
  getSocket,
};
