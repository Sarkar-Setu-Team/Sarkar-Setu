import mongoose, { Schema, Document } from 'mongoose';

export interface IRenewal extends Document {
  userId: mongoose.Types.ObjectId;
  schemeId: mongoose.Types.ObjectId;
  renewalDueDate: Date;
  status: 'pending' | 'renewed' | 'overdue';
  reminderEnabled: boolean;
  lastReminderSentAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const renewalSchema = new Schema<IRenewal>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    schemeId: { type: Schema.Types.ObjectId, ref: 'Scheme', required: true },
    renewalDueDate: { type: Date, required: true, index: true },
    status: { type: String, enum: ['pending', 'renewed', 'overdue'], default: 'pending' },
    reminderEnabled: { type: Boolean, default: true },
    lastReminderSentAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model<IRenewal>('Renewal', renewalSchema);