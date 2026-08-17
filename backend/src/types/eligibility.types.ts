export interface RuleCondition {
  field: string;
  operator: string;
  value: string | number | string[];
}

export interface EligibilityCheckResponse {
  schemeId: string;
  schemeName: string;
  result: 'eligible' | 'not_eligible' | 'more_info_required';
  breakdown: Array<{
    field: string;
    requiredValue: unknown;
    actualValue: unknown;
    passed: boolean;
  }>;
  missingFields?: string[];
}