import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  fullName: string;
  email: string;
  password: string;
  phoneNumber?: string;
  role: 'citizen' | 'admin';
  isActive: boolean;
  isEmailVerified: boolean;
  preferredLanguage: string;
  profile: {
    age?: number;
    dateOfBirth?: Date;
    gender?: string;
    state?: string;
    district?: string;
    occupation?: string;
    isStudent?: boolean;
    annualIncome?: number;
    category?: string;
    familySize?: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    phoneNumber: { type: String, trim: true },
    role: { type: String, enum: ['citizen', 'admin'], default: 'citizen' },
    isActive: { type: Boolean, default: true },
    isEmailVerified: { type: Boolean, default: false },
    preferredLanguage: { type: String, default: 'en' },
    profile: {
      age: { type: Number },
      dateOfBirth: { type: Date },
      gender: { type: String },
      state: { type: String },
      district: { type: String },
      occupation: { type: String },
      isStudent: { type: Boolean },
      annualIncome: { type: Number },
      category: { type: String },
      familySize: { type: Number },
    },
  },
  { timestamps: true }
);


userSchema.index({ 'profile.state': 1 });

export default mongoose.model<IUser>('User', userSchema);