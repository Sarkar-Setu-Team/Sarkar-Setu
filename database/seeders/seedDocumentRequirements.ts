import mongoose, { Schema } from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const schemeSchema = new Schema({ slug: String }, { strict: false });
const SchemeModel = mongoose.models.Scheme || mongoose.model('Scheme', schemeSchema);

const documentRequirementSchema = new Schema(
  {
    schemeId: { type: Schema.Types.ObjectId, ref: 'Scheme' },
    documentName: String,
    isMandatory: { type: Boolean, default: true },
  },
  { timestamps: true }
);
const DocumentRequirementModel =
  mongoose.models.DocumentRequirement || mongoose.model('DocumentRequirement', documentRequirementSchema);

const seedDocumentRequirements = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/sarkar_setu');

  const scholarshipScheme = await SchemeModel.findOne({ slug: 'post-matric-scholarship' });
  const awasScheme = await SchemeModel.findOne({ slug: 'pm-awas-yojana-gramin' });

  if (!scholarshipScheme || !awasScheme) {
    throw new Error('Schemes not found — run seedSchemes.ts first');
  }

  await DocumentRequirementModel.deleteMany({
    schemeId: { $in: [scholarshipScheme._id, awasScheme._id] },
  });

  await DocumentRequirementModel.create([
    { schemeId: scholarshipScheme._id, documentName: 'Aadhaar Card', isMandatory: true },
    { schemeId: scholarshipScheme._id, documentName: 'Income Certificate', isMandatory: true },
    { schemeId: scholarshipScheme._id, documentName: 'Bonafide Certificate', isMandatory: true },
    { schemeId: scholarshipScheme._id, documentName: 'Bank Account Proof', isMandatory: true },
    { schemeId: scholarshipScheme._id, documentName: 'Caste Certificate', isMandatory: false },

    { schemeId: awasScheme._id, documentName: 'Aadhaar Card', isMandatory: true },
    { schemeId: awasScheme._id, documentName: 'Residence Proof', isMandatory: true },
    { schemeId: awasScheme._id, documentName: 'Income Certificate', isMandatory: true },
    { schemeId: awasScheme._id, documentName: 'Land Ownership Document', isMandatory: true },
    { schemeId: awasScheme._id, documentName: 'Bank Account Proof', isMandatory: true },
    { schemeId: awasScheme._id, documentName: 'BPL Card', isMandatory: false },
  ]);

  console.log('✅ Document requirements seeded');
};

seedDocumentRequirements()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('❌ Seeding document requirements failed:', err);
    process.exit(1);
  });