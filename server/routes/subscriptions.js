import { Router } from 'express';
import { createCheckout, handleWebhook, getStatus } from '../controllers/subscriptionController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

// Webhook: raw body already applied in index.js for this path — no auth
router.post('/webhook', handleWebhook);

// Authenticated routes
router.post('/create-checkout', authMiddleware, createCheckout);
router.get('/status', authMiddleware, getStatus);

export default router;
