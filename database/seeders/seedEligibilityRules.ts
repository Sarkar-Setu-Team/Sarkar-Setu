import mongoose, { Schema } from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const schemeSchema = new Schema({ slug: String }, { strict: false });
const SchemeModel = mongoose.models.Scheme || mongoose.model('Scheme', schemeSchema);

const eligibilityRuleSchema = new Schema(
  {
    schemeId: { type: Schema.Types.ObjectId, ref: 'Scheme' },
    conditions: [{ field: String, operator: String, value: Schema.Types.Mixed }],
    logic: { type: String, enum: ['AND', 'OR'], default: 'AND' },
    requiredFields: [String],
  },
  { timestamps: true }
);
const EligibilityRuleModel = mongoose.models.EligibilityRule || mongoose.model('EligibilityRule', eligibilityRuleSchema);

const seedEligibilityRules = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/sarkar_setu');

  const scholarshipScheme = await SchemeModel.findOne({ slug: 'post-matric-scholarship' });
  const awasScheme = await SchemeModel.findOne({ slug: 'pm-awas-yojana-gramin' });
  const yuvaScheme = await SchemeModel.findOne({ slug: 'yuva-swavalamban-yojana' });

  if (!scholarshipScheme || !awasScheme || !yuvaScheme) {
    throw new Error('Schemes not found — run seedSchemes.ts first');
  }

  await EligibilityRuleModel.deleteMany({
    schemeId: { $in: [scholarshipScheme._id, awasScheme._id, yuvaScheme._id] },
  });

  await EligibilityRuleModel.create([
    {
      schemeId: scholarshipScheme._id,
      conditions: [
        { field: 'age', operator: 'greater_than_equals', value: 18 },
        { field: 'annualIncome', operator: 'less_than_equals', value: 300000 },
        { field: 'isStudent', operator: 'equals', value: true },
      ],
      logic: 'AND',
      requiredFields: ['age', 'annualIncome', 'isStudent'],
    },
    {
      schemeId: awasScheme._id,
      conditions: [
        { field: 'annualIncome', operator: 'less_than_equals', value: 200000 },
        { field: 'category', operator: 'in', value: ['SC', 'ST', 'OBC', 'General'] },
      ],
      logic: 'AND',
      requiredFields: ['annualIncome', 'category'],
    },
    {
      schemeId: yuvaScheme._id,
      conditions: [
        { field: 'age', operator: 'greater_than_equals', value: 18 },
        { field: 'age', operator: 'less_than_equals', value: 35 },
        { field: 'state', operator: 'equals', value: 'Uttar Pradesh' },
      ],
      logic: 'AND',
      requiredFields: ['age', 'state'],
    },
  ]);

  console.log('✅ Eligibility rules seeded');
};

seedEligibilityRules()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('❌ Seeding eligibility rules failed:', err);
    process.exit(1);
  });