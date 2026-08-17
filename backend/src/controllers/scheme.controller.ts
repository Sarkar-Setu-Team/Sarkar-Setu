import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { success, error } from '../utils/responseFormatter';
import SchemeModel from '../models/Scheme.model';

export const listSchemes = asyncHandler(async (req: Request, res: Response) => {
  const { category, state, search } = req.query;
  const filter: Record<string, unknown> = { isActive: true };

  if (category) filter.category = category;
  if (state) filter.$or = [{ applicableStates: state }, { applicableRegionType: 'central' }];
  if (search) filter.$text = { $search: search as string };

  const schemes = await SchemeModel.find(filter).limit(50);
  return success(res, 200, 'Schemes fetched', schemes);
});

export const getSchemeById = asyncHandler(async (req: Request, res: Response) => {
  const scheme = await SchemeModel.findById(req.params.id);
  if (!scheme) return error(res, 404, 'Scheme not found');
  return success(res, 200, 'Scheme fetched', scheme);
});

export const createScheme = asyncHandler(async (req: Request, res: Response) => {
  const scheme = await SchemeModel.create({ ...req.body, createdBy: (req as any).user.userId });
  return success(res, 201, 'Scheme created', scheme);
});

export const updateScheme = asyncHandler(async (req: Request, res: Response) => {
  const scheme = await SchemeModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!scheme) return error(res, 404, 'Scheme not found');
  return success(res, 200, 'Scheme updated', scheme);
});

export const deleteScheme = asyncHandler(async (req: Request, res: Response) => {
  await SchemeModel.findByIdAndUpdate(req.params.id, { isActive: false });
  return success(res, 200, 'Scheme deactivated');
});