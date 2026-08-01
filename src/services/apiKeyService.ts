import crypto from 'crypto';
import { prisma } from '../config/prisma';

export async function createApiKey(userId: string, planName: string) {
  const plan = await prisma.plan.findUnique({ where: { name: planName } });
  if (!plan) throw new Error('Plan not found');

  const key = 'rs_live_' + crypto.randomBytes(16).toString('hex');

  const apiKey = await prisma.apiKey.create({
    data: { key, userId, planId: plan.id },
  });

  return apiKey;
}