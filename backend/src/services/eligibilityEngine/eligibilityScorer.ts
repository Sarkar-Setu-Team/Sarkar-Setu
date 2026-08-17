import { IEligibilityRule } from '../../models/EligibilityRule.model';
import { conditionOperators } from './conditionOperators';

export interface ConditionBreakdown {
  field: string;
  operator: string;
  requiredValue: unknown;
  actualValue: unknown;
  passed: boolean;
}

// Used for UI display — e.g. "Age >= 18 ✔ Passed" shown per condition on the result screen
export const getEligibilityBreakdown = (
  profile: Record<string, unknown>,
  rule: IEligibilityRule
): ConditionBreakdown[] => {
  return rule.conditions.map((condition) => {
    const operatorFn = conditionOperators[condition.operator];
    const actualValue = profile[condition.field];
    const passed = operatorFn ? operatorFn(actualValue, condition.value) : false;

    return {
      field: condition.field,
      operator: condition.operator,
      requiredValue: condition.value,
      actualValue,
      passed,
    };
  });
};