import DocumentRequirementModel from '../../models/DocumentRequirement.model';
import UserDocumentModel from '../../models/UserDocument.model';
import mongoose from 'mongoose';

export interface ReadinessResult {
  percent: number;
  totalRequired: number;
  available: number;
  missing: number;
  expiringSoon: number;
  breakdown: Array<{ documentName: string; status: string; isMandatory: boolean }>;
}

export const calculateReadiness = async (
  userId: string,
  schemeId: string
): Promise<ReadinessResult> => {
  const requirements = await DocumentRequirementModel.find({ schemeId: new mongoose.Types.ObjectId(schemeId) });
  const userDocs = await UserDocumentModel.find({ userId: new mongoose.Types.ObjectId(userId) });

  const userDocMap = new Map(userDocs.map((doc) => [doc.documentName, doc.status]));

  const breakdown = requirements.map((req) => ({
    documentName: req.documentName,
    status: userDocMap.get(req.documentName) || 'missing',
    isMandatory: req.isMandatory,
  }));

  const totalRequired = requirements.length;
  const available = breakdown.filter((b) => b.status === 'available').length;
  const missing = breakdown.filter((b) => b.status === 'missing').length;
  const expiringSoon = breakdown.filter((b) => b.status === 'expiring').length;

  const percent = totalRequired === 0 ? 0 : Math.round((available / totalRequired) * 100);

  return { percent, totalRequired, available, missing, expiringSoon, breakdown };
};