import winston from 'winston';
import fs from 'fs';

const mode = process.env.NODE_ENV || 'development';

if (!fs.existsSync('logs')) {
  fs.mkdirSync('logs');
}

const transports = [new winston.transports.Console()];

if (mode === 'production') {
  transports.push(
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
    }),
    new winston.transports.File({
      filename: 'logs/combined.log',
    })
  );
}

export const logger = winston.createLogger({
  level: 'info',

  format: winston.format.combine(
    winston.format.timestamp({
      format: 'YYYY-MM-DD HH:mm:ss',
    }),
    winston.format.errors({ stack: true }),
    winston.format.printf(({ timestamp, level, message, stack }) => {
      return `${timestamp} [${level.toUpperCase()}]: ${stack || message}`;
    })
  ),

  transports,
});
