import { z } from 'zod';
import { RULE_OPERATORS, RULE_LOGIC } from '../config/constants';

const conditionSchema = z.object({
  field: z.string().min(1, 'Field name required'),
  operator: z.enum(Object.values(RULE_OPERATORS) as [string, ...string[]]),
  value: z.union([z.string(), z.number(), z.array(z.string())]),
});

export const createEligibilityRuleSchema = z.object({
  schemeId: z.string().min(1, 'Scheme ID required'),
  conditions: z.array(conditionSchema).min(1, 'At least one condition required'),
  logic: z.enum(Object.values(RULE_LOGIC) as [string, ...string[]]).default('AND'),
  requiredFields: z.array(z.string()).default([]),
});