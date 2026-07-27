import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load root .env (useful when running from root folder or on Render)
dotenv.config();

// Load server/.env (useful for local development fallback)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../../.env') });

/**
 * Environment Variables Validator & Configuration Loader
 * Fails fast if mandatory production configurations are missing.
 */
export const validateEnv = () => {
  const requiredEnv = ['MONGODB_URI', 'JWT_SECRET'];
  const missingEnv = [];

  for (const envVar of requiredEnv) {
    if (!process.env[envVar] || process.env[envVar].includes('<username>')) {
      missingEnv.push(envVar);
    }
  }

  if (missingEnv.length > 0 && process.env.NODE_ENV === 'production') {
    console.error(
      `\n[FATAL] Missing or invalid mandatory environment variables: ${missingEnv.join(', ')}`
    );
    console.error('Please configure server/.env before launching in production.\n');
    process.exit(1);
  }

  return {
    PORT: process.env.PORT || 5001,
    NODE_ENV: process.env.NODE_ENV || 'development',
    MONGODB_URI: process.env.MONGODB_URI,
    JWT_SECRET: process.env.JWT_SECRET || 'fallback_jwt_secret_key_restaurant_os',
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || '',
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET || '',
    CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || 'demo_cloud',
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || '',
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || '',
    CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
  };
};

export const env = validateEnv();
