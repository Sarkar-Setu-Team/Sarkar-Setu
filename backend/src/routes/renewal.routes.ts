import { Router } from 'express';
import {
  getMyRenewals,
  toggleRenewalReminder,
  markAsRenewed,
} from '../controllers/renewal.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate);
router.get('/', getMyRenewals);
router.patch('/:id/reminder', toggleRenewalReminder);
router.patch('/:id/renewed', markAsRenewed);

export default router;