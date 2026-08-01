import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/prisma';
import { checkTokenBucket } from '../services/bucketService';

export async function rateLimiter(req: Request, res: Response, next: NextFunction) {
  const apiKeyHeader = req.headers['x-api-key'] as string;

  if (!apiKeyHeader) {
    return res.status(401).json({ error: 'Missing x-api-key header' });
  }

  const apiKey = await prisma.apiKey.findUnique({
    where: { key: apiKeyHeader },
    include: { plan: true },
  });

  if (!apiKey || !apiKey.active) {
    return res.status(401).json({ error: 'Invalid API key' });
  }

  const result = await checkTokenBucket(
    apiKey.key,
    apiKey.plan.capacity,
    apiKey.plan.refillRate
  );

  res.setHeader('X-RateLimit-Limit', result.capacity);
  res.setHeader('X-RateLimit-Remaining', result.remaining);

  if (!result.allowed) {
    return res.status(429).json({ error: 'Too Many Requests. Try again shortly.' });
  }

  next();
}