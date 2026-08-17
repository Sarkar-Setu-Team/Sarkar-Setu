import { Router } from 'express';
import { getDashboardStats, listAllUsers, getAuditLogs } from '../controllers/admin.controller';
import { authenticate } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { ROLES } from '../config/constants';

const router = Router();

router.use(authenticate, requireRole(ROLES.ADMIN));
router.get('/dashboard-stats', getDashboardStats);
router.get('/users', listAllUsers);
router.get('/audit-logs', getAuditLogs);

export default router;