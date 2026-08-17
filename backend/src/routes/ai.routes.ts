import { Router } from 'express';
import { explainEligibilityResult } from '../controllers/ai.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate);
router.get('/explain/:schemeId', explainEligibilityResult);

export default router;