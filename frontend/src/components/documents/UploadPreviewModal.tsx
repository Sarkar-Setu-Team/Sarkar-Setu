import Modal from '../common/Modal';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';

interface UploadPreviewModalProps {
  isOpen: boolean;
  file: File | null;
  onConfirm: () => void;
  onCancel: () => void;
  isUploading: boolean;
}

export default function UploadPreviewModal({ isOpen, file, onConfirm, onCancel, isUploading }: UploadPreviewModalProps) {
  if (!file) return null;

  const isImage = file.type.startsWith('image/');
  const previewUrl = isImage ? URL.createObjectURL(file) : null;

  return (
    <Modal isOpen={isOpen} onClose={onCancel} title="Confirm Upload">
      <div className="flex flex-col items-center gap-4">
        {isImage && previewUrl ? (
          <img src={previewUrl} alt="preview" className="max-h-56 rounded-lg object-contain" />
        ) : (
          <div className="flex h-32 w-32 items-center justify-center rounded-lg bg-[var(--color-accent)]">
            <FileText size={32} className="text-[var(--color-primary)]" />
          </div>
        )}

        <p className="text-sm font-medium text-[var(--color-text)]">{file.name}</p>
        <p className="text-xs text-[var(--color-text-muted)]">{(file.size / 1024 / 1024).toFixed(2)} MB</p>

        <div className="flex w-full gap-3">
          <button onClick={onCancel} className="flex-1 rounded-lg border border-[var(--color-border)] py-2.5 text-sm font-medium">
            Cancel
          </button>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={onConfirm}
            disabled={isUploading}
            className="flex-1 rounded-lg gradient-primary py-2.5 text-sm font-medium text-white disabled:opacity-60"
          >
            {isUploading ? 'Uploading...' : 'Confirm & Upload'}
          </motion.button>
        </div>
      </div>
    </Modal>
  );
}