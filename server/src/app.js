import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import { env } from './config/env.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import { sanitizeInput } from './middleware/sanitizeMiddleware.js';
import { errorMiddleware } from './middleware/errorMiddleware.js';

import { setupSwagger } from './config/swagger.js';
import authRoutes from './routes/authRoutes.js';
import restaurantRoutes from './routes/restaurantRoutes.js';
import tableRoutes from './routes/tableRoutes.js';
import menuCategoryRoutes from './routes/menuCategoryRoutes.js';
import menuItemRoutes from './routes/menuItemRoutes.js';
import inventoryRoutes from './routes/inventoryRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import reservationRoutes from './routes/reservationRoutes.js';
import billRoutes from './routes/billRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import platformRoutes from './routes/platformRoutes.js';

const app = express();

// Security Headers (Helmet)
app.use(helmet());

// Response Compression (Gzip)
app.use(compression());

// Request Logging (Morgan)
if (env.NODE_ENV === 'production') {
  app.use(morgan('combined'));
} else if (env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// CORS Configuration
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
  const isClientUrl = origin === env.CLIENT_URL;
  const isSameOrigin = origin === sameOriginUrl;

  return isLocalhost || isClientUrl || isSameOrigin;
};

const corsOptionsDelegate = (req, callback) => {
  const allowed = isOriginAllowed(req);
  if (allowed) {
    callback(null, {
      origin: true,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    });
  } else {
    callback(new Error('Not allowed by CORS'));
  }
};

app.use('/api', cors(corsOptionsDelegate));

// Body Parsers & Input Sanitization
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(sanitizeInput);

// Rate Limiting (Skip during automated tests)
if (env.NODE_ENV !== 'test') {
  app.use('/api', apiLimiter);
}

/**
 * Health & Monitoring Endpoint
 */
app.get('/health', (req, res) => {
  const isConnected = mongoose.connection.readyState === 1;
  const memory = process.memoryUsage();

  const memoryUsageMB = {
    rss: `${(memory.rss / 1024 / 1024).toFixed(2)} MB`,
    heapTotal: `${(memory.heapTotal / 1024 / 1024).toFixed(2)} MB`,
    heapUsed: `${(memory.heapUsed / 1024 / 1024).toFixed(2)} MB`,
  };

  return res.status(isConnected ? 200 : 503).json({
    status: isConnected ? 'success' : 'error',
    database: isConnected ? 'connected' : 'disconnected',
    realtimeGateway: 'socket.io active',
    version: '1.0.0',
    uptime: `${Math.floor(process.uptime())} seconds`,
    memoryUsage: memoryUsageMB,
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// Setup Swagger OpenAPI Documentation
setupSwagger(app);

// Register API v1 Route Modules
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/restaurants', restaurantRoutes);
app.use('/api/v1/tables', tableRoutes);
app.use('/api/v1/menu-categories', menuCategoryRoutes);
app.use('/api/v1/menu-items', menuItemRoutes);
app.use('/api/v1/inventory', inventoryRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/reservations', reservationRoutes);
app.use('/api/v1/bills', billRoutes);
app.use('/api/v1/notifications', notificationRoutes);
app.use('/api/v1/upload', uploadRoutes);
app.use('/api/v1/ai', aiRoutes);
app.use('/api/v1/platform', platformRoutes);

// Serve static client assets in production
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.join(__dirname, '../../client/dist');

app.use(express.static(clientDistPath));

// Wildcard SPA route fallback (non-API / non-socket)
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/socket.io') || req.path.startsWith('/health')) {
    return next();
  }
  res.sendFile(path.join(clientDistPath, 'index.html'));
});

// Global Central Error Handler
app.use(errorMiddleware);

export default app;
