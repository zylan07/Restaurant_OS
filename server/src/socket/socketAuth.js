import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Socket.IO JWT Authentication Middleware
 * Authenticates handshakes before allowing socket connection
 */
export const socketAuth = async (socket, next) => {
  try {
    let token = socket.handshake.auth?.token || socket.handshake.headers?.authorization;

    if (token && token.startsWith('Bearer ')) {
      token = token.split(' ')[1];
    }

    if (!token) {
      const err = new Error('Authentication token missing.');
      err.data = { code: 'UNAUTHORIZED' };
      return next(err);
    }

    const secret = process.env.JWT_SECRET || 'fallback_jwt_secret_key_restaurant_os';
    const decoded = jwt.verify(token, secret);

    const user = await User.findById(decoded.id).select('-password');
    if (!user || !user.isActive) {
      const err = new Error('User account not found or deactivated.');
      err.data = { code: 'UNAUTHORIZED' };
      return next(err);
    }

    // Attach authenticated user payload to socket
    socket.user = user;
    next();
  } catch (error) {
    console.error(`[Socket Auth Error] Handshake rejected: ${error.message}`);
    const err = new Error('Invalid or expired authentication token.');
    err.data = { code: 'UNAUTHORIZED' };
    next(err);
  }
};
