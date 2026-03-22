import { Router } from 'express';
import { getDraws, getDraw } from '../controllers/drawController.js';

const router = Router();

// Public routes
router.get('/', getDraws);
router.get('/:id', getDraw);

export default router;
