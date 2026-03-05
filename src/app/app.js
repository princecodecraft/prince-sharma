import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import fileUpload from 'express-fileupload';
import { config } from '../config/index.js';
import { errorMiddleware } from '../middlewares/error.js';

const app = express();

const allowedOrigins = [config.get('frontendUrl'), config.get('adminUrl')];

app.use(
  cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials:true
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload({useTempFiles: true, tempFileDir: '/tmp/'}));

// Routes
app.use("/api/v1", (await import('../routes/index.js')).default);

app.use(errorMiddleware)

export default app;
