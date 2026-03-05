import express from 'express';
import { UserController } from '../../controllers/index.js';
import { isAuthenticated } from '../../middlewares/auth.js';

const router = express.Router();

router.post("/register", UserController.register);
router.post("/login", UserController.login);
router.get("/logout", isAuthenticated, UserController.logout);
router.get("/me", isAuthenticated, UserController.getUserProfile);
router.get("/me/portfolio",  UserController.getUserForPortfolio);
router.put("/update/profile", isAuthenticated, UserController.updateUserProfile);
router.put("/update/password", isAuthenticated, UserController.updatePassword);

export default router;