import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware';
import { generateKey } from '../controllers/apiKeyController';

const router = Router();

/**
 * @swagger
 * /keys/generate:
 *   post:
 *     tags: [API Keys]
 *     summary: Generate an API key
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: API key created
 *       400:
 *         description: Failed to create key
 *       401:
 *         description: Unauthorized
 */
router.post('/generate', requireAuth, generateKey);

export default router;
