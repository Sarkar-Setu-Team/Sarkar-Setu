import mongoose, { Schema } from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';

dotenv.config();

// Minimal local schema — intentionally not importing from backend/, since database/ and
// backend/ are separate TypeScript projects and cross-project .ts imports aren't reliable
// across different module systems/tsconfigs.
const userSchema = new Schema(
  {
    fullName: String,
    email: { type: String, unique: true, lowercase: true },
    password: String,
    role: { type: String, enum: ['citizen', 'admin'], default: 'citizen' },
    isActive: { type: Boolean, default: true },
    isEmailVerified: { type: Boolean, default: false },
    preferredLanguage: { type: String, default: 'en' },
    profile: {
      age: Number,
      state: String,
      district: String,
      occupation: String,
      isStudent: Boolean,
      annualIncome: Number,
      category: String,
      familySize: Number,
    },
  },
  { timestamps: true }
);

const UserModel = mongoose.models.User || mongoose.model('User', userSchema);

const seedUsers = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/sarkar_setu');

  const adminPassword = await bcrypt.hash('Admin@12345', 10);
  const citizenPassword = await bcrypt.hash('Citizen@12345', 10);

  await UserModel.deleteMany({ email: { $in: ['admin@sarkarsetu.gov.in', 'manas.verma@example.com'] } });

  await UserModel.create([
    {
      fullName: 'Platform Admin',
      email: 'admin@sarkarsetu.gov.in',
      password: adminPassword,
      role: 'admin',
      isEmailVerified: true,
      preferredLanguage: 'en',
    },
    {
      fullName: 'Manas Verma',
      email: 'manas.verma@example.com',
      password: citizenPassword,
      role: 'citizen',
      isEmailVerified: true,
      preferredLanguage: 'hi',
      profile: {
        age: 22,
        state: 'Uttar Pradesh',
        district: 'Lucknow',
        occupation: 'Student',
        isStudent: true,
        annualIncome: 250000,
        category: 'General',
        familySize: 4,
      },
    },
  ]);

  console.log('✅ Users seeded');
};

seedUsers()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('❌ Seeding users failed:', err);
    process.exit(1);
  });