import multer from 'multer';
import { UPLOAD_LIMITS } from '../config/constants';

// Stores file in memory buffer (not disk) — we stream it directly to Cloudinary
const storage = multer.memoryStorage();

export const uploadSingleFile = multer({
  storage,
  limits: { fileSize: UPLOAD_LIMITS.MAX_FILE_SIZE_MB * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (UPLOAD_LIMITS.ALLOWED_DOCUMENT_TYPES.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Unsupported file type'));
    }
  },
}).single('file');

export const uploadAudioFile = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 }, // 15MB cap for voice queries
}).single('audio');