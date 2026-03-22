import { Router } from 'express';
import { getCharities, getCharity } from '../controllers/charityController.js';

const router = Router();

router.get('/', getCharities);
router.get('/:id', getCharity);

export default router;
