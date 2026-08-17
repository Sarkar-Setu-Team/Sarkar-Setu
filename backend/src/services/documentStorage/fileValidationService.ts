import { UPLOAD_LIMITS } from '../../config/constants';

export interface FileValidationResult {
  isValid: boolean;
  error?: string;
}

export const validateFile = (
  fileSizeBytes: number,
  mimeType: string,
  isImage: boolean = false
): FileValidationResult => {
  const maxSizeBytes = UPLOAD_LIMITS.MAX_FILE_SIZE_MB * 1024 * 1024;

  if (fileSizeBytes > maxSizeBytes) {
    return { isValid: false, error: `File exceeds ${UPLOAD_LIMITS.MAX_FILE_SIZE_MB}MB limit` };
  }

  const allowedTypes = isImage ? UPLOAD_LIMITS.ALLOWED_IMAGE_TYPES : UPLOAD_LIMITS.ALLOWED_DOCUMENT_TYPES;
  if (!allowedTypes.includes(mimeType)) {
    return { isValid: false, error: `File type ${mimeType} not allowed` };
  }

  return { isValid: true };
};