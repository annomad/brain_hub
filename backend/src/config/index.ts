import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3000'),
  database: {
    url: process.env.DATABASE_URL || 'postgresql://localhost:5432/brain_hub',
    poolSize: parseInt(process.env.DB_POOL_SIZE || '10'),
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'default_secret_key_for_development',
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  },
  redis: {
    url: process.env.REDIS_URL || 'redis://localhost:6379',
  },
  security: {
    saltRounds: parseInt(process.env.SALT_ROUNDS || '12'),
    maxUploadSize: process.env.MAX_UPLOAD_SIZE || '10mb',
  },
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX || '100'),
  },
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  backendUrl: process.env.BACKEND_URL || 'http://localhost:3000',
};