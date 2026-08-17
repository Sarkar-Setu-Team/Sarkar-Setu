import mongoose, { Schema } from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const schemeSchema = new Schema(
  {
    slug: { type: String, unique: true, lowercase: true },
    name: String,
    description: String,
    benefitDetails: String,
    category: String,
    benefitType: String,
    applicableStates: [String],
    applicableRegionType: { type: String, enum: ['central', 'state'], default: 'central' },
    isActive: { type: Boolean, default: true },
    translations: [
      {
        language: String,
        name: String,
        description: String,
        benefitDetails: String,
      },
    ],
  },
  { timestamps: true }
);

const SchemeModel = mongoose.models.Scheme || mongoose.model('Scheme', schemeSchema);

const schemes = [
  {
    slug: 'post-matric-scholarship',
    name: 'Post Matric Scholarship Scheme',
    description: 'Financial assistance for SC/ST/OBC students pursuing post-matriculation or higher education.',
    benefitDetails: 'Covers tuition fees, maintenance allowance, and other education-related expenses.',
    category: 'Education',
    benefitType: 'Scholarship',
    applicableStates: ['Uttar Pradesh', 'Bihar', 'Madhya Pradesh'],
    applicableRegionType: 'central',
    translations: [
      {
        language: 'hi',
        name: 'पोस्ट मैट्रिक छात्रवृत्ति योजना',
        description: 'एससी/एसटी/ओबीसी छात्रों के लिए वित्तीय सहायता जो मैट्रिक के बाद या उच्च शिक्षा प्राप्त कर रहे हैं।',
        benefitDetails: 'ट्यूशन फीस, रखरखाव भत्ता और अन्य शिक्षा संबंधी खर्चों को कवर करता है।',
      },
    ],
  },
  {
    slug: 'pm-awas-yojana-gramin',
    name: 'PM Awas Yojana (Gramin)',
    description: 'Housing scheme for all eligible rural families to build or enhance their houses.',
    benefitDetails: 'Financial assistance up to ₹1.2 lakh for pucca house construction in rural areas.',
    category: 'Housing',
    benefitType: 'Subsidy',
    applicableStates: [],
    applicableRegionType: 'central',
    translations: [
      {
        language: 'hi',
        name: 'पीएम आवास योजना (ग्रामीण)',
        description: 'सभी पात्र ग्रामीण परिवारों के लिए घर बनाने या सुधारने की आवास योजना।',
        benefitDetails: 'ग्रामीण क्षेत्रों में पक्के घर के निर्माण के लिए ₹1.2 लाख तक की वित्तीय सहायता।',
      },
    ],
  },
  {
    slug: 'yuva-swavalamban-yojana',
    name: 'Mukhyamantri Yuva Swavalamban Yojana',
    description: 'Financial aid and skill development support for youth to promote self-employment.',
    benefitDetails: 'Subsidized loans and training support for starting a small business.',
    category: 'Employment',
    benefitType: 'Loan Subsidy',
    applicableStates: ['Uttar Pradesh'],
    applicableRegionType: 'state',
    translations: [
      {
        language: 'hi',
        name: 'मुख्यमंत्री युवा स्वावलंबन योजना',
        description: 'स्वरोजगार को बढ़ावा देने के लिए युवाओं हेतु वित्तीय सहायता और कौशल विकास सहायता।',
        benefitDetails: 'छोटे व्यवसाय शुरू करने के लिए सब्सिडी वाले ऋण और प्रशिक्षण सहायता।',
      },
    ],
  },
];

const seedSchemes = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/sarkar_setu');

  await SchemeModel.deleteMany({ slug: { $in: schemes.map((s) => s.slug) } });
  const created = await SchemeModel.insertMany(schemes);

  console.log(`✅ ${created.length} schemes seeded`);
};

seedSchemes()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('❌ Seeding schemes failed:', err);
    process.exit(1);
  });