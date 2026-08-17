import { Router } from 'express';
import { getMyDeadlines, createDeadline, updateDeadline } from '../controllers/deadline.controller';
import { authenticate } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { ROLES } from '../config/constants';

const router = Router();

router.use(authenticate);
router.get('/my-deadlines', getMyDeadlines);
router.post('/', requireRole(ROLES.ADMIN), createDeadline);
router.put('/:id', requireRole(ROLES.ADMIN), updateDeadline);

export default router;