import express from 'express';
import messageRoutes from "./message/message.routes.js";
import userRoutes from "./user/user.routes.js";

const router = express.Router();

router.use("/message", messageRoutes);
router.use("/user", userRoutes);

export default router;