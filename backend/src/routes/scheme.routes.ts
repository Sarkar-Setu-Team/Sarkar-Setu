import { Router } from 'express';
import {
  listSchemes,
  getSchemeById,
  createScheme,
  updateScheme,
  deleteScheme,
} from '../controllers/scheme.controller';
import { authenticate } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { validateRequest } from '../middleware/validateRequest.middleware';
import { createSchemeSchema, updateSchemeSchema } from '../validators/scheme.validator';
import { logAdminAction } from '../middleware/auditLogger.middleware';
import { ROLES } from '../config/constants';

const router = Router();

// Public browsing (citizens can view without login too, for discovery)
router.get('/', listSchemes);
router.get('/:id', getSchemeById);

// Admin-only mutations
router.post(
  '/',
  authenticate,
  requireRole(ROLES.ADMIN),
  validateRequest(createSchemeSchema),
  logAdminAction('scheme_created', 'Scheme'),
  createScheme
);
router.put(
  '/:id',
  authenticate,
  requireRole(ROLES.ADMIN),
  validateRequest(updateSchemeSchema),
  logAdminAction('scheme_updated', 'Scheme'),
  updateScheme
);
router.delete(
  '/:id',
  authenticate,
  requireRole(ROLES.ADMIN),
  logAdminAction('scheme_deactivated', 'Scheme'),
  deleteScheme
);

export default router;