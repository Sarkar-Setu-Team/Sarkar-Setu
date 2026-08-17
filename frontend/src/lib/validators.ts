import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});

export const signupSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const profileSchema = z.object({
  age: z.number().min(0).max(120).optional(),
  state: z.string().min(1, 'State is required'),
  occupation: z.string().min(1, 'Occupation is required'),
  isStudent: z.boolean().optional(),
  annualIncome: z.number().min(0, 'Income cannot be negative'),
  category: z.string().optional(),
});