// Extends Express's Request type globally so req.user is recognized everywhere without imports
import { TokenPayload } from '../services/auth/tokenService';

declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}

export {};