import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { success, error } from '../utils/responseFormatter';
import { AuthRequest } from '../middleware/auth.middleware';
import UserModel from '../models/User.model';
import SchemeModel from '../models/Scheme.model';
import EligibilityRuleModel from '../models/EligibilityRule.model';
import ApplicationModel from '../models/Application.model';
import { evaluateEligibility } from '../services/eligibilityEngine/ruleEvaluator';
import { getEligibilityBreakdown } from '../services/eligibilityEngine/eligibilityScorer';

export const checkEligibility = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { schemeId } = req.params;

  const [user, scheme, rule] = await Promise.all([
    UserModel.findById(req.user!.userId),
    SchemeModel.findById(schemeId),
    EligibilityRuleModel.findOne({ schemeId }),
  ]);

  if (!scheme) return error(res, 404, 'Scheme not found');
  if (!rule) return error(res, 400, 'Eligibility rules not configured for this scheme yet');

  const profile = (user?.profile || {}) as Record<string, unknown>;
  const evaluation = evaluateEligibility(profile, rule);
  const breakdown = getEligibilityBreakdown(profile, rule);

  await ApplicationModel.findOneAndUpdate(
    { userId: req.user!.userId, schemeId },
    { status: evaluation.result, eligibilityCheckedAt: new Date() },
    { upsert: true }
  );

  return success(res, 200, 'Eligibility checked', {
    schemeId,
    schemeName: scheme.name,
    result: evaluation.result,
    breakdown,
    missingFields: evaluation.missingFields,
  });
});

export const checkAllEligibleSchemes = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await UserModel.findById(req.user!.userId);
  const profile = (user?.profile || {}) as Record<string, unknown>;

  const schemes = await SchemeModel.find({ isActive: true });
  const results = [];

  for (const scheme of schemes) {
    const rule = await EligibilityRuleModel.findOne({ schemeId: scheme._id });
    if (!rule) continue;

    const evaluation = evaluateEligibility(profile, rule);
    if (evaluation.result === 'eligible') {
      results.push({ schemeId: scheme._id, name: scheme.name, category: scheme.category });
    }
  }

  return success(res, 200, 'Eligible schemes calculated', results);
});