import { Router } from 'express';
import {
  getMyNotifications,
  markNotificationRead,
  markAllRead,
} from '../controllers/notification.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate);
router.get('/', getMyNotifications);
router.patch('/:id/read', markNotificationRead);
router.patch('/mark-all-read', markAllRead);

export default router;