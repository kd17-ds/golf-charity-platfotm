import { Router } from 'express';
import { updateUserCharity } from '../controllers/charityController.js';
import { getUserWinnings } from '../controllers/userController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.put('/charity', authMiddleware, updateUserCharity);
router.get('/winnings', authMiddleware, getUserWinnings);

export default router;
