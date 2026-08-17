import { useState } from 'react';
import { useDocumentUpload } from './useDocuments';

const MAX_SIZE_MB = 10;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function useImageUpload() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const uploadMutation = useDocumentUpload();

  const selectImage = (file: File): boolean => {
    setValidationError(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setValidationError('Only JPG, PNG, or WEBP images are allowed');
      return false;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setValidationError(`Image must be under ${MAX_SIZE_MB}MB`);
      return false;
    }

    setPreviewUrl(URL.createObjectURL(file));
    return true;
  };

  const uploadImage = (documentName: string, file: File) => {
    uploadMutation.mutate({ documentName, file });
  };

  const clearPreview = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
  };

  return {
    previewUrl,
    validationError,
    selectImage,
    uploadImage,
    clearPreview,
    isUploading: uploadMutation.isPending,
  };
}