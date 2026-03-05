import express from 'express';
import cors from 'cors';
import { config } from '../config/index.js';

const app = express();

const allowedOrigins = [config.get('frontendUrl'), config.get('adminUrl')];

app.use(
  cors({
    origin: allowedOrigins,
  })
);

export default app;
