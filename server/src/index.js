import http from 'http';
import app from './app.js';
import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import { initSocket } from './socket/socket.js';

const server = http.createServer(app);

// 1. Initialize Socket.IO Real-Time Gateway
initSocket(server);

/**
 * Initialize Database Connection First, Then Start HTTP Server
 */
const startServer = async () => {
  try {
    // Await database connection before listening for HTTP traffic
    await connectDB();

    server.listen(env.PORT, () => {
      console.log(`[RestaurantOS Server & Socket.IO] Running in ${env.NODE_ENV} mode on http://localhost:${env.PORT}`);
    });
  } catch (error) {
    console.error(`[Fatal Startup Error] Could not start server: ${error.message}`);
    process.exit(1);
  }
};

startServer();
