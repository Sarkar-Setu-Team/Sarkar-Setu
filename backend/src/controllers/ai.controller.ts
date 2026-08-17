import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { success, error } from '../utils/responseFormatter';
import { AuthRequest } from '../middleware/auth.middleware';
import SchemeModel from '../models/Scheme.model';
import EligibilityRuleModel from '../models/EligibilityRule.model';
import UserModel from '../models/User.model';
import { getEligibilityBreakdown } from '../services/eligibilityEngine/eligibilityScorer';
import { explainIneligibility } from '../services/voice-assistant/explanationService';

// Text-based (non-voice) AI explanation endpoint — used by the chat fallback UI
export const explainEligibilityResult = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { schemeId } = req.params;

  const [user, scheme, rule] = await Promise.all([
    UserModel.findById(req.user!.userId),
    SchemeModel.findById(schemeId),
    EligibilityRuleModel.findOne({ schemeId }),
  ]);

  if (!scheme || !rule) return error(res, 404, 'Scheme or rules not found');

  const breakdown = getEligibilityBreakdown((user?.profile || {}) as Record<string, unknown>, rule);
  const explanation = await explainIneligibility(scheme.name, breakdown);

  return success(res, 200, 'Explanation generated', { explanation });
});