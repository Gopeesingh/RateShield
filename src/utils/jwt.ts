import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET as string;

export function signToken(payload: object) {
  return jwt.sign(payload, SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });
}

export function verifyToken(token: string) {
  return jwt.verify(token, SECRET);
}