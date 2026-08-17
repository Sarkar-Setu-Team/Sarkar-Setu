import mongoose, { Schema, Document } from 'mongoose';

export interface IDocumentRequirement extends Document {
  schemeId: mongoose.Types.ObjectId;
  documentName: string;
  documentDescription?: string;
  isMandatory: boolean;
  acceptedFileTypes: string[];
  createdAt: Date;
  updatedAt: Date;
}

const documentRequirementSchema = new Schema<IDocumentRequirement>(
  {
    schemeId: { type: Schema.Types.ObjectId, ref: 'Scheme', required: true, index: true },
    documentName: { type: String, required: true },
    documentDescription: { type: String },
    isMandatory: { type: Boolean, default: true },
    acceptedFileTypes: [{ type: String, default: ['application/pdf', 'image/jpeg', 'image/png'] }],
  },
  { timestamps: true }
);

export default mongoose.model<IDocumentRequirement>('DocumentRequirement', documentRequirementSchema);