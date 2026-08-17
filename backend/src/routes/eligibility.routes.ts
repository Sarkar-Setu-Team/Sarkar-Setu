import { Router } from 'express';
import { checkEligibility, checkAllEligibleSchemes } from '../controllers/eligibility.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate);
router.get('/check/:schemeId', checkEligibility);
router.get('/check-all', checkAllEligibleSchemes);

export default router;