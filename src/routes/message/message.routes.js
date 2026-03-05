import expresss from 'express';
import { MessageController } from '../../controllers/index.js';
import { isAuthenticated } from '../../middlewares/auth.js';

const router = expresss.Router();

router.post("/send", MessageController.sendMessage);
router.get("/", isAuthenticated, MessageController.getAllMessages);
router.delete("/:id", isAuthenticated, MessageController.deleteMessage);

export default router;