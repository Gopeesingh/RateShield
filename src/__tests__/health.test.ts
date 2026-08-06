import request from 'supertest';
import app from '../app';
import { redis } from '../config/redis';
import { prisma } from '../config/prisma';

describe('GET /health', () => {
  afterAll(async () => {
    await redis.quit();
    await prisma.$disconnect();
  });

  it('returns status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
