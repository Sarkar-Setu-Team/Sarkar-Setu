import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, FileText } from 'lucide-react';

interface DocumentUploadBoxProps {
  onFileSelect: (documentName: string, file: File) => void;
  label?: string;
}

export default function DocumentUploadBox({ onFileSelect, label = 'Upload Document' }: DocumentUploadBoxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFile = (file: File) => {
    setFileName(file.name);
    const documentName = prompt('Which document is this? (e.g. Aadhaar Card)') || file.name;
    onFileSelect(documentName, file);
  };

  return (
    <motion.div
      whileHover={{ borderColor: 'var(--color-primary)' }}
      onClick={() => inputRef.current?.click()}
      className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[var(--color-border)] p-6 text-center"
    >
      <input ref={inputRef} type="file" accept="application/pdf" hidden onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
      {fileName ? (
        <>
          <FileText size={24} className="text-[var(--color-primary)]" />
          <p className="text-xs font-medium text-[var(--color-text)]">{fileName}</p>
        </>
      ) : (
        <>
          <UploadCloud size={24} className="text-[var(--color-text-muted)]" />
          <p className="text-xs text-[var(--color-text-muted)]">{label}</p>
          <p className="text-[10px] text-[var(--color-text-muted)]">PDF only, up to 10MB</p>
        </>
      )}
    </motion.div>
  );
}