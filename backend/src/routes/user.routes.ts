import { Router } from 'express';
import { getCurrentUser, updateCurrentUser } from '../controllers/user.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate);
router.get('/me', getCurrentUser);
router.put('/me', updateCurrentUser);

export default router;