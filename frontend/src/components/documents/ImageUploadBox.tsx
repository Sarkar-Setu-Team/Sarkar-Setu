import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Camera} from 'lucide-react';
import { useImageUpload } from '../../hooks/useImageUpload';

interface ImageUploadBoxProps {
  onFileSelect: (documentName: string, file: File) => void;
  label?: string;
}

export default function ImageUploadBox({ onFileSelect, label = 'Upload Photo' }: ImageUploadBoxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { previewUrl, validationError, selectImage, clearPreview } = useImageUpload();

  const handleFile = (file: File) => {
    const isValid = selectImage(file);
    if (isValid) {
      const documentName = prompt('Which document is this photo? (e.g. Residence Proof)') || file.name;
      onFileSelect(documentName, file);
    }
  };

  return (
    <motion.div
      whileHover={{ borderColor: 'var(--color-primary)' }}
      onClick={() => inputRef.current?.click()}
      className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[var(--color-border)] p-6 text-center"
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        capture="environment"
        hidden
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />

      {previewUrl ? (
        <div className="flex flex-col items-center gap-2">
          <img src={previewUrl} alt="preview" className="h-16 w-16 rounded-lg object-cover" />
          <button onClick={(e) => { e.stopPropagation(); clearPreview(); }} className="text-[10px] text-[var(--color-danger)]">Remove</button>
        </div>
      ) : (
        <>
          <Camera size={24} className="text-[var(--color-text-muted)]" />
          <p className="text-xs text-[var(--color-text-muted)]">{label}</p>
          <p className="text-[10px] text-[var(--color-text-muted)]">JPG, PNG, or WEBP — up to 10MB</p>
        </>
      )}

      {validationError && <p className="text-[10px] text-[var(--color-danger)]">{validationError}</p>}
    </motion.div>
  );
}