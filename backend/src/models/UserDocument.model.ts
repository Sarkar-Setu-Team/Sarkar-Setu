import mongoose, { Schema, Document } from 'mongoose';

export interface IUserDocument extends Document {
  userId: mongoose.Types.ObjectId;
  documentName: string;
  status: 'available' | 'missing' | 'expiring';
  fileType: 'pdf' | 'image';
  fileUrl?: string;          // Cloudinary secure_url
  cloudinaryPublicId?: string; // needed for delete/replace
  expiryDate?: Date;
  uploadedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const userDocumentSchema = new Schema<IUserDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    documentName: { type: String, required: true },
    status: { type: String, enum: ['available', 'missing', 'expiring'], default: 'missing' },
    fileType: { type: String, enum: ['pdf', 'image'] },
    fileUrl: { type: String },
    cloudinaryPublicId: { type: String },
    expiryDate: { type: Date },
    uploadedAt: { type: Date },
  },
  { timestamps: true }
);

userDocumentSchema.index({ userId: 1, documentName: 1 }, { unique: true });

export default mongoose.model<IUserDocument>('UserDocument', userDocumentSchema);