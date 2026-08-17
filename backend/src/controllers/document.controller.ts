import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { success, error } from '../utils/responseFormatter';
import { AuthRequest } from '../middleware/auth.middleware';
import UserDocumentModel from '../models/UserDocument.model';
import { validateFile } from '../services/documentStorage/fileValidationService';
import { uploadToCloudinary, deleteFromCloudinary } from '../services/documentStorage/cloudinaryUploadService';
import { calculateReadiness } from '../services/documentReadiness/readinessCalculator';

export const listUserDocuments = asyncHandler(async (req: AuthRequest, res: Response) => {
  const documents = await UserDocumentModel.find({ userId: req.user!.userId });
  return success(res, 200, 'Documents fetched', documents);
});

export const uploadDocument = asyncHandler(async (req: AuthRequest, res: Response) => {
  const file = (req as any).file;
  const { documentName } = req.body;

  if (!file) return error(res, 400, 'No file uploaded');

  const isImage = file.mimetype.startsWith('image/');
  const validation = validateFile(file.size, file.mimetype, isImage);
  if (!validation.isValid) return error(res, 400, validation.error!);

  const uploadResult = await uploadToCloudinary(file.buffer, req.user!.userId, documentName, isImage);

  const existing = await UserDocumentModel.findOne({ userId: req.user!.userId, documentName });
  if (existing?.cloudinaryPublicId) {
    await deleteFromCloudinary(existing.cloudinaryPublicId);
  }

  const doc = await UserDocumentModel.findOneAndUpdate(
    { userId: req.user!.userId, documentName },
    {
      status: 'available',
      fileType: isImage ? 'image' : 'pdf',
      fileUrl: uploadResult.url,
      cloudinaryPublicId: uploadResult.publicId,
      uploadedAt: new Date(),
    },
    { upsert: true, new: true }
  );

  return success(res, 200, 'Document uploaded successfully', doc);
});

export const getReadinessForScheme = asyncHandler(async (req: AuthRequest, res: Response) => {
  const readiness = await calculateReadiness(req.user!.userId, req.params.schemeId);
  return success(res, 200, 'Readiness calculated', readiness);
});