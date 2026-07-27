import mongoose from 'mongoose';

/**
 * MongoDB Atlas Dedicated Connection Manager
 * Strictly connects to MongoDB Atlas cluster with retry logic and detailed error reporting.
 * ZERO in-memory or local database fallbacks.
 */
export const connectDB = async (maxRetries = 5, initialDelay = 3000) => {
  let attempt = 0;
  let delay = initialDelay;

  // Set Mongoose options
  mongoose.set('strictQuery', true);

  // Set up connection event listeners
  mongoose.connection.on('disconnected', () => {
    console.warn('[MongoDB Atlas] Warning: Lost connection to cluster. Attempting background reconnect...');
  });

  mongoose.connection.on('reconnected', () => {
    console.log('[MongoDB Atlas] Connection re-established successfully.');
  });

  mongoose.connection.on('error', (err) => {
    console.error(`[MongoDB Atlas] Runtime Error: ${err.message}`);
  });

  const uri = process.env.MONGODB_URI;

  if (!uri || uri.includes('<username>')) {
    console.error('[MongoDB Atlas Fatal Error] MONGODB_URI is missing or contains placeholder values.');
    console.error('Please configure server/.env with your MongoDB Atlas connection string.');
    process.exit(1);
  }

  const connectionOptions = {
    serverSelectionTimeoutMS: 5000, // 5 seconds per retry attempt
    connectTimeoutMS: 10000,        // 10 seconds socket timeout
    maxPoolSize: 10,
  };

  while (attempt < maxRetries) {
    try {
      attempt++;
      console.log(`[MongoDB Atlas] Connecting to cluster (Attempt ${attempt}/${maxRetries})...`);

      const conn = await mongoose.connect(uri, connectionOptions);

      console.log('\n===============================================================');
      console.log('[MongoDB Atlas] Connected Successfully');
      console.log(`Host: ${conn.connection.host}`);
      console.log(`Database: ${conn.connection.name || 'restaurant_os'}`);
      console.log('===============================================================\n');

      return conn;
    } catch (error) {
      console.error(`\n[MongoDB Atlas] Connection Attempt ${attempt} Failed: ${error.message}`);

      if (attempt < maxRetries) {
        console.log(`Retrying in ${delay / 1000} seconds...`);
        await new Promise((resolve) => setTimeout(resolve, delay));
        delay *= 1.5;
      } else {
        printAtlasDiagnostics(error);
        throw error;
      }
    }
  }
};

/**
 * Diagnostic Report detailing Atlas IP Whitelisting steps for SSL Alert 80
 */
const printAtlasDiagnostics = (error) => {
  console.error('\n======================================================================');
  console.error('[MongoDB Atlas Connection Failure Diagnostic Report]');
  console.error('======================================================================');
  console.error(`Error Code: ${error.code || 'TLS_HANDSHAKE_ERROR'}`);
  console.error(`Message: ${error.message}\n`);
  console.error('EXACT ROOT CAUSE:');
  console.error('MongoDB Atlas rejected TLS handshake with SSL Alert Number 80 (tlsv1 alert internal error).');
  console.error('This happens when your current IP address is not whitelisted in MongoDB Atlas Network Access.');
  console.error('');
  console.error('ACTIONABLE FIX (Takes 30 seconds):');
  console.error('1. Log in to https://cloud.mongodb.com');
  console.error('2. Select your Project -> Network Access (in Security section on left menu)');
  console.error('3. Click "+ Add IP Address"');
  console.error('4. Click "ALLOW ACCESS FROM ANYWHERE" (adds 0.0.0.0/0) or "ADD CURRENT IP ADDRESS"');
  console.error('5. Click "Confirm" and wait 10-15 seconds for Atlas to update access rules.');
  console.error('======================================================================\n');
};

/**
 * Clean connection teardown
 */
export const closeDB = async () => {
  try {
    await mongoose.connection.close();
    console.log('[MongoDB Atlas] Connection closed cleanly.');
  } catch (err) {
    console.error(`[MongoDB Atlas] Error during teardown: ${err.message}`);
  }
};

process.on('SIGINT', async () => {
  await closeDB();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await closeDB();
  process.exit(0);
});
