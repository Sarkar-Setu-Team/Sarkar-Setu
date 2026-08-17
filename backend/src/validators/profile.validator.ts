import { z } from 'zod';

export const profileUpdateSchema = z.object({
  age: z.number().min(0).max(120).optional(),
  dateOfBirth: z.string().optional(),
  gender: z.string().optional(),
  state: z.string().optional(),
  district: z.string().optional(),
  occupation: z.string().optional(),
  isStudent: z.boolean().optional(),
  annualIncome: z.number().min(0).optional(),
  category: z.string().optional(),
  familySize: z.number().min(1).optional(),
  preferredLanguage: z.enum(['en', 'hi']).optional(),
});