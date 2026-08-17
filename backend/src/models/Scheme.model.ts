import mongoose, { Schema, Document } from 'mongoose';

export interface ISchemeTranslation {
  language: string;
  name: string;
  description: string;
  benefitDetails: string;
}

export interface IScheme extends Document {
  slug: string;
  name: string;
  description: string;
  benefitDetails: string;
  category: string;
  benefitType: string;
  applicableStates: string[];
  applicableRegionType: 'central' | 'state';
  isActive: boolean;
  translations: ISchemeTranslation[];
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const translationSchema = new Schema<ISchemeTranslation>(
  {
    language: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    benefitDetails: { type: String, required: true },
  },
  { _id: false }
);

const schemeSchema = new Schema<IScheme>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    benefitDetails: { type: String, required: true },
    category: { type: String, required: true, index: true },
    benefitType: { type: String, required: true },
    applicableStates: [{ type: String }],
    applicableRegionType: { type: String, enum: ['central', 'state'], default: 'central' },
    isActive: { type: Boolean, default: true },
    translations: [translationSchema],
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

schemeSchema.index({ name: 'text', description: 'text' });
schemeSchema.index({ category: 1, isActive: 1 });

export default mongoose.model<IScheme>('Scheme', schemeSchema);