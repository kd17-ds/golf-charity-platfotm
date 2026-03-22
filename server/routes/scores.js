import { Router } from 'express';
import { getScores, addScore, updateScore, deleteScore } from '../controllers/scoreController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/', getScores);
router.post('/', addScore);
router.put('/:id', updateScore);
router.delete('/:id', deleteScore);

export default router;
