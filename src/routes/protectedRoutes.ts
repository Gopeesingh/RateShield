import { Router } from 'express';
import { rateLimiter } from '../middleware/rateLimiter';

const router = Router();

/**
 * @swagger
 * /protected/ping:
 *   get:
 *     tags: [Protected]
 *     summary: Rate-limited ping
 *     security:
 *       - apiKeyAuth: []
 *     responses:
 *       200:
 *         description: Within rate limit
 *       429:
 *         description: Rate limit exceeded
 */
router.get('/ping', rateLimiter, (req, res) => {
  res.json({ message: 'pong 🏓 — you are within your rate limit!' });
});

export default router;
