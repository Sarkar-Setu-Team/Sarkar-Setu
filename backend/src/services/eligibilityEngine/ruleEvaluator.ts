import { IEligibilityRule } from '../../models/EligibilityRule.model';
import { conditionOperators } from './conditionOperators';
import { getMissingRequiredFields } from './ruleParser';
import { ELIGIBILITY_RESULT } from '../../config/constants';

export interface EligibilityEvaluationResult {
  result: 'eligible' | 'not_eligible' | 'more_info_required';
  missingFields?: string[];
  failedConditions?: string[];
}

export const evaluateEligibility = (
  profile: Record<string, unknown>,
  rule: IEligibilityRule
): EligibilityEvaluationResult => {
  // Step 1: check required fields are present
  const missingFields = getMissingRequiredFields(profile, rule);
  if (missingFields.length > 0) {
    return { result: ELIGIBILITY_RESULT.MORE_INFO_REQUIRED, missingFields };
  }

  // Step 2: evaluate each condition
  const conditionResults = rule.conditions.map((condition) => {
    const operatorFn = conditionOperators[condition.operator];
    if (!operatorFn) {
      throw new Error(`Unknown operator: ${condition.operator}`);
    }
    const profileValue = profile[condition.field];
    const passed = operatorFn(profileValue, condition.value);
    return { field: condition.field, passed };
  });

  // Step 3: combine using AND / OR logic
  const isEligible =
    rule.logic === 'AND'
      ? conditionResults.every((c) => c.passed)
      : conditionResults.some((c) => c.passed);

  if (isEligible) {
    return { result: ELIGIBILITY_RESULT.ELIGIBLE };
  }

  const failedConditions = conditionResults.filter((c) => !c.passed).map((c) => c.field);
  return { result: ELIGIBILITY_RESULT.NOT_ELIGIBLE, failedConditions };
};