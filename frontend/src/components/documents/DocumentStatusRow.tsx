import { useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, AlertTriangle, Upload } from 'lucide-react';

interface Document {
  _id: string;
  documentName: string;
  status: 'available' | 'missing' | 'expiring';
}

const STATUS_CONFIG = {
  available: { icon: CheckCircle, color: 'var(--color-success)', bg: '#E6F4EA', label: 'Available' },
  missing: { icon: XCircle, color: 'var(--color-danger)', bg: '#FBEAEA', label: 'Missing' },
  expiring: { icon: AlertTriangle, color: 'var(--color-warning)', bg: '#FFF4E0', label: 'Expiring Soon' },
};

interface DocumentStatusRowProps {
  document: Document;
  onUploadDocument: (file: File) => void;
}

export default function DocumentStatusRow({ document, onUploadDocument }: DocumentStatusRowProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const config = STATUS_CONFIG[document.status];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center justify-between border-b border-[var(--color-border)] py-3.5 last:border-0"
    >
      <div className="flex items-center gap-3">
        <Icon size={18} style={{ color: config.color }} />
        <span className="text-sm font-medium text-[var(--color-text)]">{document.documentName}</span>
      </div>

      <div className="flex items-center gap-3">
        <span
          className="rounded-full px-3 py-1 text-xs font-semibold"
          style={{ backgroundColor: config.bg, color: config.color }}
        >
          {config.label}
        </span>

        {document.status !== 'available' && (
          <>
            <input
              ref={inputRef}
              type="file"
              accept="application/pdf,image/*"
              hidden
              onChange={(e) => e.target.files?.[0] && onUploadDocument(e.target.files[0])}
            />
            <button onClick={() => inputRef.current?.click()} className="text-[var(--color-primary)] hover:text-[var(--color-primary-dark)]">
              <Upload size={16} />
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
}