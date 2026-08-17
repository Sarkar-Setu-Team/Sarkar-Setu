import { z } from 'zod';

export const createSchemeSchema = z.object({
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase, hyphenated'),
  name: z.string().min(2, 'Name is required'),
  description: z.string().min(10, 'Description is too short'),
  benefitDetails: z.string().min(5),
  category: z.string().min(2),
  benefitType: z.string().min(2),
  applicableStates: z.array(z.string()).default([]),
  applicableRegionType: z.enum(['central', 'state']).default('central'),
});

export const updateSchemeSchema = createSchemeSchema.partial();