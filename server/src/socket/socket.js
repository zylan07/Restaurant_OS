import { Server } from 'socket.io';
import { socketAuth } from './socketAuth.js';
import { joinUserRooms } from './roomManager.js';

let io = null;

/**
 * Initializes Socket.IO Server attached to Express HTTP Server
 * @param {object} httpServer - Node.js HTTP Server instance
 */
export const initSocket = (httpServer) => {
  const isOriginAllowed = (req) => {
    const origin = req.headers.origin;
    const host = req.headers.host;
    const protocol = req.headers['x-forwarded-proto'] || 
                     (req.socket && req.socket.encrypted ? 'https' : 'http') || 
                     'http';
    const sameOriginUrl = `${protocol}://${host}`;

    const isLocalhost = !origin || 
                        origin.startsWith('http://localhost:') || 
                        origin.startsWith('http://127.0.0.1:') || 
                        origin.startsWith('http://[::1]:');
    const isClientUrl = origin === process.env.CLIENT_URL;
    const isSameOrigin = origin === sameOriginUrl;

    return isLocalhost || isClientUrl || isSameOrigin;
  };

  const corsOptionsDelegate = (req, callback) => {
    const allowed = isOriginAllowed(req);
    if (allowed) {
      callback(null, { origin: true, credentials: true });
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  };

  io = new Server(httpServer, {
    cors: corsOptionsDelegate,
    pingTimeout: 60000,
    pingInterval: 25000,
  });

  // Authenticate handshakes using JWT
  io.use(socketAuth);

  io.on('connection', (socket) => {
    console.log(
      `[Socket.IO] Client Connected: ${socket.id} (User: ${socket.user.name}, Role: ${socket.user.role})`
    );

    // Auto-join user rooms
    joinUserRooms(socket);

    socket.on('disconnect', (reason) => {
      console.log(`[Socket.IO] Client Disconnected: ${socket.id} (Reason: ${reason})`);
    });

    socket.on('error', (err) => {
      console.error(`[Socket.IO Error] Socket ${socket.id}: ${err.message}`);
    });
  });

  console.log('[Socket.IO] Real-Time Gateway Initialized');
  return io;
};

/**
 * Helper to retrieve initialized Socket.IO server instance
 */
export const getIO = () => {
  if (!io) {
    console.warn('[Socket.IO] Warning: Attempting to access IO before initialization.');
  }
  return io;
};
