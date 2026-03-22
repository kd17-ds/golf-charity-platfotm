import { Router } from 'express';
import { createCheckout, handleWebhook, getStatus } from '../controllers/subscriptionController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.post('/webhook', handleWebhook);
router.post('/create-checkout', authMiddleware, createCheckout);
router.get('/status', authMiddleware, getStatus);

export default router;
