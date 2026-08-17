import { z } from 'zod';

export const createDocumentRequirementSchema = z.object({
  schemeId: z.string().min(1),
  documentName: z.string().min(2),
  documentDescription: z.string().optional(),
  isMandatory: z.boolean().default(true),
});

export const updateDocumentStatusSchema = z.object({
  documentName: z.string().min(2),
  status: z.enum(['available', 'missing', 'expiring']),
  expiryDate: z.string().optional(),
});