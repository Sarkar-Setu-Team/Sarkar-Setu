import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import SchemeModel from '../../backend/src/models/Scheme.model';
import EligibilityRuleModel from '../../backend/src/models/EligibilityRule.model';
import DocumentRequirementModel from '../../backend/src/models/DocumentRequirement.model';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config();

const exportSchemeData = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/sarkar_setu');

  const schemes = await SchemeModel.find();
  const exportData = [];

  for (const scheme of schemes) {
    const rules = await EligibilityRuleModel.find({ schemeId: scheme._id });
    const documents = await DocumentRequirementModel.find({ schemeId: scheme._id });
    exportData.push({ scheme, rules, documents });
  }

  const outputPath = path.join(__dirname, '../exports', `schemes-export-${Date.now()}.json`);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(exportData, null, 2));

  console.log(`✅ Exported ${schemes.length} schemes to ${outputPath}`);
};

exportSchemeData()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('❌ Export failed:', err);
    process.exit(1);
  });