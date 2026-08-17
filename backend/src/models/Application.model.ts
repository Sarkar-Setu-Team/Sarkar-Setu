import mongoose, { Schema, Document } from 'mongoose';

export interface IApplication extends Document {
  userId: mongoose.Types.ObjectId;
  schemeId: mongoose.Types.ObjectId;
  status: 'eligible' | 'not_eligible' | 'applied' | 'approved' | 'rejected';
  eligibilityCheckedAt: Date;
  applicationDeadline?: Date;
  appliedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const applicationSchema = new Schema<IApplication>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    schemeId: { type: Schema.Types.ObjectId, ref: 'Scheme', required: true, index: true },
    status: {
      type: String,
      enum: ['eligible', 'not_eligible', 'applied', 'approved', 'rejected'],
      default: 'eligible',
    },
    eligibilityCheckedAt: { type: Date, default: Date.now },
    applicationDeadline: { type: Date },
    appliedAt: { type: Date },
  },
  { timestamps: true }
);

applicationSchema.index({ userId: 1, schemeId: 1 }, { unique: true });

export default mongoose.model<IApplication>('Application', applicationSchema);