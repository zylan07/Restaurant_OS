import { ApiError } from '../utils/ApiError.js';

/**
 * Enhanced Production-Ready Central Error Handler Middleware
 */
export const errorMiddleware = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  error.statusCode = err.statusCode || 500;

  // 1. Mongoose Bad ObjectId (CastError)
  if (err.name === 'CastError') {
    const message = `Resource not found. Invalid ID format: ${err.value}`;
    error = new ApiError(400, message);
  }

  // 2. Mongoose Duplicate Key Error (11000)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    const value = err.keyValue ? err.keyValue[field] : '';
    const message = `Duplicate value '${value}' entered for unique ${field}. Please use another value.`;
    error = new ApiError(400, message);
  }

  // 3. Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((el) => el.message);
    const message = `Invalid input data: ${errors.join('. ')}`;
    error = new ApiError(400, message);
  }

  // 4. JWT Authentication Errors
  if (err.name === 'JsonWebTokenError') {
    error = new ApiError(401, 'Invalid authentication token. Please log in again.');
  }

  if (err.name === 'TokenExpiredError') {
    error = new ApiError(401, 'Your authentication token has expired. Please log in again.');
  }

  // Structured Server Log
  if (error.statusCode >= 500) {
    console.error(`[ERROR 500] ${req.method} ${req.originalUrl}:`, err.stack || err);
  } else {
    console.warn(`[WARN ${error.statusCode}] ${req.method} ${req.originalUrl}: ${error.message}`);
  }

  return res.status(error.statusCode).json({
    status: error.statusCode >= 500 ? 'error' : 'fail',
    message: error.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
