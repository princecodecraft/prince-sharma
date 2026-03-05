import 'dotenv/config';
import { logger } from '../../utils/logger.js';

const _config = {
  port: process.env.PORT || 8080,
  mode: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.MONGODB_URI,
  frontendUrl: process.env.FRONTEND_URL,
  adminUrl: process.env.ADMIN_URL,
  cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME,
  cloudinaryApiKey: process.env.CLOUDINARY_API_KEY,
  cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpires: process.env.JWT_EXPIRES,
  cookieExpires: process.env.COOKIE_EXPIRES,
};

const config = {
  get(key) {
    const value = _config[key];
    if (!value) {
      logger.info(
        `The ${key} variable not found, Make sure to pass the ${key} variable in .env file`
      );
    }
    return value;
  },
};

export default config;
