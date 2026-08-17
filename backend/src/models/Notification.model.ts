import mongoose, { Schema, Document } from 'mongoose';

export interface INotification extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  message: string;
  type: 'deadline' | 'renewal' | 'eligibility' | 'system' | 'broadcast';
  isRead: boolean;
  relatedSchemeId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const notificationSchema = new Schema<INotification>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ['deadline', 'renewal', 'eligibility', 'system', 'broadcast'],
      required: true,
    },
    isRead: { type: Boolean, default: false },
    relatedSchemeId: { type: Schema.Types.ObjectId, ref: 'Scheme' },
  },
  { timestamps: true }
);

notificationSchema.index({ userId: 1, isRead: 1 });

export default mongoose.model<INotification>('Notification', notificationSchema);