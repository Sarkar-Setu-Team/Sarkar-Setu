import { IEligibilityRule } from '../../models/EligibilityRule.model';

// Checks whether the citizen's profile has all fields the rule needs to be evaluated at all
export const getMissingRequiredFields = (
  profile: Record<string, unknown>,
  rule: IEligibilityRule
): string[] => {
  return rule.requiredFields.filter((field) => {
    const value = profile[field];
    return value === undefined || value === null || value === '';
  });
};