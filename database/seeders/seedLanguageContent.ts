import mongoose, { Schema } from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const languageContentSchema = new Schema(
  {
    key: { type: String, unique: true },
    namespace: String,
    translations: Schema.Types.Mixed,
  },
  { timestamps: true }
);
const LanguageContentModel =
  mongoose.models.LanguageContent || mongoose.model('LanguageContent', languageContentSchema);

const languageContent = [
  {
    key: 'dashboard.welcome_message',
    namespace: 'dashboard',
    translations: { en: 'Find. Check. Apply. Benefit.', hi: 'खोजें। जांचें। आवेदन करें। लाभ पाएं।' },
  },
  {
    key: 'dashboard.eligible_schemes',
    namespace: 'dashboard',
    translations: { en: 'Eligible Schemes For You', hi: 'आपके लिए पात्र योजनाएं' },
  },
  {
    key: 'documents.readiness_label',
    namespace: 'documents',
    translations: { en: 'Document Readiness', hi: 'दस्तावेज़ तैयारी' },
  },
  {
    key: 'eligibility.you_are_eligible',
    namespace: 'schemes',
    translations: { en: 'You are Eligible', hi: 'आप पात्र हैं' },
  },
  {
    key: 'eligibility.you_are_not_eligible',
    namespace: 'schemes',
    translations: { en: 'You are Not Eligible', hi: 'आप पात्र नहीं हैं' },
  },
];

const seedLanguageContent = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/sarkar_setu');

  await LanguageContentModel.deleteMany({ key: { $in: languageContent.map((c) => c.key) } });
  await LanguageContentModel.insertMany(languageContent);

  console.log('✅ Language content seeded');
};

seedLanguageContent()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('❌ Seeding language content failed:', err);
    process.exit(1);
  });