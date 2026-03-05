import express from 'express';
import messageRoutes from "./message/message.routes.js";

const router = express.Router();

router.use("/message", messageRoutes);

export default router;