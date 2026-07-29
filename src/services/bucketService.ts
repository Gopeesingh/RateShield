import fs from 'fs';
import path from 'path';
import { redis } from '../config/redis';

const luaScript = fs.readFileSync(path.join(__dirname, '../lua/tokenBucket.lua'), 'utf-8');

interface BucketResult {
  allowed: boolean;
  remaining: number;
  capacity: number;
}

export async function checkTokenBucket(
  apiKey: string,
  capacity: number,
  refillRate: number
): Promise<BucketResult> {
  const key = `bucket:${apiKey}`;
  const now = Math.floor(Date.now() / 1000);

  const result = (await redis.eval(
    luaScript,
    1,          // number of KEYS
    key,        // KEYS[1]
    capacity,   // ARGV[1]
    refillRate, // ARGV[2]
    now,        // ARGV[3]
    1           // ARGV[4] — cost of this request
  )) as [number, number, number];

  const [allowed, remaining, cap] = result;

  return {
    allowed: allowed === 1,
    remaining: Math.floor(remaining),
    capacity: cap,
  };
}