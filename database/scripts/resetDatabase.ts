import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const resetDatabase = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/sarkar_setu';
  await mongoose.connect(mongoUri);

  const collections = await mongoose.connection.db.collections();

  for (const collection of collections) {
    await collection.deleteMany({});
    console.log(`Cleared collection: ${collection.collectionName}`);
  }

  console.log('✅ Database reset complete');
};

resetDatabase()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('❌ Database reset failed:', err);
    process.exit(1);
  });