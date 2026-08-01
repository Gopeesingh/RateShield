import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware';
import { generateKey } from '../controllers/apiKeyController';

const router = Router();
router.post('/generate', requireAuth, generateKey);

export default router;