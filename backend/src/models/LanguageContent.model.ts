import mongoose, { Schema, Document } from 'mongoose';

export interface ILanguageContent extends Document {
  key: string;
  namespace: string;
  translations: Record<string, string>;
  createdAt: Date;
  updatedAt: Date;
}

const languageContentSchema = new Schema<ILanguageContent>(
  {
    key: { type: String, required: true, unique: true },
    namespace: { type: String, required: true, index: true },
    translations: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<ILanguageContent>('LanguageContent', languageContentSchema);