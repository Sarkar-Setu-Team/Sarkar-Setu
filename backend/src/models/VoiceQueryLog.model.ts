import mongoose, { Schema, Document } from 'mongoose';

export interface IVoiceQueryLog extends Document {
  userId: mongoose.Types.ObjectId;
  transcript: string;
  queryType: 'scheme_discovery' | 'eligibility_explanation' | 'document_help' | 'general';
  responseText: string;
  language: string;
  audioDurationSeconds?: number;
  wasHelpful?: boolean;
  createdAt: Date;
}

const voiceQueryLogSchema = new Schema<IVoiceQueryLog>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    transcript: { type: String, required: true },
    queryType: {
      type: String,
      enum: ['scheme_discovery', 'eligibility_explanation', 'document_help', 'general'],
      default: 'general',
    },
    responseText: { type: String, required: true },
    language: { type: String, default: 'en' },
    audioDurationSeconds: { type: Number },
    wasHelpful: { type: Boolean },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export default mongoose.model<IVoiceQueryLog>('VoiceQueryLog', voiceQueryLogSchema);