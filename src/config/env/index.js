import 'dotenv/config';
import { logger } from '../../utils/logger.js';

const _config = {
  port: process.env.PORT,
  databaseUrl: process.env.MONGODB_URI,
};

export const config = {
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
