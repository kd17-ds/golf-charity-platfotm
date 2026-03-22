import { Router } from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import adminMiddleware from '../middleware/adminMiddleware.js';

import { getUsers, deleteUser, updateUser, getAnalytics } from '../controllers/adminUserController.js';
import { getAdminDraws, simulateDraw, publishDraw } from '../controllers/drawController.js';
import { getAllCharities, createCharity, updateCharity, deleteCharity } from '../controllers/adminCharityController.js';
import { getWinners, verifyWinner, payoutWinner } from '../controllers/adminWinnerController.js';

const router = Router();

// All admin routes require auth + admin role
router.use(authMiddleware, adminMiddleware);

// Users
router.get('/users', getUsers);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

// Draws
router.get('/draws', getAdminDraws);
router.post('/draws/simulate', simulateDraw);
router.post('/draws/publish', publishDraw);

// Charities
router.get('/charities', getAllCharities);
router.post('/charities', createCharity);
router.put('/charities/:id', updateCharity);
router.delete('/charities/:id', deleteCharity);

// Winners
router.get('/winners', getWinners);
router.put('/winners/:id/verify', verifyWinner);
router.put('/winners/:id/payout', payoutWinner);

// Analytics
router.get('/analytics', getAnalytics);

export default router;
