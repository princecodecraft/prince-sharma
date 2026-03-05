import app from './app/app.js';
import { config, connectDB } from './config/index.js';
import { logger } from './utils/logger.js';

const startServer = async () => {
  await connectDB();
  const port = config.get('port');
  const mode = config.get('mode');
  app.listen(port, () => {
    logger.info(`Application server is running in ${mode} mode on http://localhost:${port}`);
  });
};

startServer();
