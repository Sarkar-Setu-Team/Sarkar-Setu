import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import schemeRoutes from './scheme.routes';
import eligibilityRoutes from './eligibility.routes';
import documentRoutes from './document.routes';
import deadlineRoutes from './deadline.routes';
import renewalRoutes from './renewal.routes';
import notificationRoutes from './notification.routes';
import voiceRoutes from './voice.routes';
import aiRoutes from './ai.routes';
import adminRoutes from './admin.routes';
import healthRoutes from './health.routes';

const router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/schemes', schemeRoutes);
router.use('/eligibility', eligibilityRoutes);
router.use('/documents', documentRoutes);
router.use('/deadlines', deadlineRoutes);
router.use('/renewals', renewalRoutes);
router.use('/notifications', notificationRoutes);
router.use('/voice', voiceRoutes);
router.use('/ai', aiRoutes);
router.use('/admin', adminRoutes);

export default router;