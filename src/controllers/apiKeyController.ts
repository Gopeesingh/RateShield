import { Request, Response } from 'express';
import { createApiKey } from '../services/apiKeyService';

export async function generateKey(req: any, res: Response) {
  try {
    const userId = req.user.userId; // set by auth middleware
    const key = await createApiKey(userId, 'FREE');
    res.status(201).json(key);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}