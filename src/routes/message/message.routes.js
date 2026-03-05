import expresss from 'express';
import { MessageController } from '../../controllers/index.js';

const router = expresss.Router();

router.post("/send", MessageController.sendMessage);
router.get("/", MessageController.getAllMessages);
router.delete("/:id", MessageController.deleteMessage);

export default router;