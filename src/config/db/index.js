import mongoose from 'mongoose';
import { logger } from '../../utils/logger.js';
import config from '../env/index.js';

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () => {
      logger.info('Connected to database successfully.');
    });
    mongoose.connection.on('error', (err) => {
      logger.error('Failed to connect to database: ' + err);
    });
    await mongoose.connect(config.get('databaseUrl'));
  } catch (error) {
    logger.error('Error connecting to database: ' + error.message);
    process.exit(1);
  }
};
export default connectDB;
