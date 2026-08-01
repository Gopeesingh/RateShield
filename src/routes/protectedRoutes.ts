import { Router } from 'express';
import { rateLimiter } from '../middleware/rateLimiter';

const router = Router();

router.get('/ping', rateLimiter, (req, res) => {
  res.json({ message: 'pong 🏓 — you are within your rate limit!' });
});

export default router;