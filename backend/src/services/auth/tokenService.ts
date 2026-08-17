import jwt, { SignOptions } from 'jsonwebtoken';
import { env } from '../../config/env.config';

export interface TokenPayload {
  userId: string;
  role: 'citizen' | 'admin';
}

export const generateAccessToken = (payload: TokenPayload): string => {
  const options: SignOptions = {
    expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'],
  };

  return jwt.sign(payload, env.jwtSecret, options);
};

export const generateRefreshToken = (payload: TokenPayload): string => {
  const options: SignOptions = {
    expiresIn: env.refreshTokenExpiresIn as SignOptions['expiresIn'],
  };

  return jwt.sign(payload, env.refreshTokenSecret, options);
};

export const verifyAccessToken = (token: string): TokenPayload => {
  return jwt.verify(token, env.jwtSecret) as TokenPayload;
};

export const verifyRefreshToken = (token: string): TokenPayload => {
  return jwt.verify(token, env.refreshTokenSecret) as TokenPayload;
};