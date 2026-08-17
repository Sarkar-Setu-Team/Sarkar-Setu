import { v2 as cloudinary } from 'cloudinary';
import { env } from './env.config';

cloudinary.config({
  cloud_name: env.cloudinaryCloudName,
  api_key: env.cloudinaryApiKey,
  api_secret: env.cloudinaryApiSecret,
  secure: true,
});

export default cloudinary;

// Folder structure used within Cloudinary to keep uploads organized:
// sarkar-setu/documents/{userId}/{documentName}
// sarkar-setu/images/{userId}/{documentName}
export const CLOUDINARY_FOLDERS = {
  DOCUMENTS: 'sarkar-setu/documents',
  IMAGES: 'sarkar-setu/images',
};