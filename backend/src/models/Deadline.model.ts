import mongoose, { Schema, Document } from 'mongoose';

export interface IDeadline extends Document {
  schemeId: mongoose.Types.ObjectId;
  title: string;
  deadlineDate: Date;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const deadlineSchema = new Schema<IDeadline>(
  {
    schemeId: { type: Schema.Types.ObjectId, ref: 'Scheme', required: true, index: true },
    title: { type: String, required: true },
    deadlineDate: { type: Date, required: true, index: true },
    description: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IDeadline>('Deadline', deadlineSchema);