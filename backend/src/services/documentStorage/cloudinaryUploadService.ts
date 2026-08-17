import cloudinary, { CLOUDINARY_FOLDERS } from '../../config/cloudinary.config';
import { Readable } from 'stream';

export interface UploadResult {
  url: string;
  publicId: string;
}

const bufferToStream = (buffer: Buffer): Readable => {
  const readable = new Readable();
  readable.push(buffer);
  readable.push(null);
  return readable;
};

export const uploadToCloudinary = (
  fileBuffer: Buffer,
  userId: string,
  documentName: string,
  isImage: boolean
): Promise<UploadResult> => {
  const folder = isImage ? CLOUDINARY_FOLDERS.IMAGES : CLOUDINARY_FOLDERS.DOCUMENTS;

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: `${folder}/${userId}`,
        public_id: documentName.replace(/\s+/g, '_').toLowerCase(),
        resource_type: 'auto',
        overwrite: true,
      },
      (error, result) => {
        if (error || !result) return reject(error);
        resolve({ url: result.secure_url, publicId: result.public_id });
      }
    );
    bufferToStream(fileBuffer).pipe(uploadStream);
  });
};

export const deleteFromCloudinary = async (publicId: string): Promise<void> => {
  await cloudinary.uploader.destroy(publicId);
};