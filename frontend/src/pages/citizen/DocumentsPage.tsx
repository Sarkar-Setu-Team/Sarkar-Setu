// import { useState } from 'react';
// import { motion } from 'framer-motion';
// import Navbar from '../../components/common/Navbar';
// import Footer from '../../components/common/Footer';
// import DocumentStatusRow from '../../components/documents/DocumentStatusRow';
// import DocumentUploadBox from '../../components/documents/DocumentUploadBox';
// import ImageUploadBox from '../../components/documents/ImageUploadBox';
// import UploadPreviewModal from '../../components/documents/UploadPreviewModal';
// import ReadinessScoreRing from '../../components/documents/ReadinessScoreRing';
// import { useDocuments, useDocumentUpload } from '../../hooks/useDocuments';
// import EmptyState from '../../components/common/EmptyState';

// export default function DocumentsPage() {
//   const { data: documents, isLoading } = useDocuments();
//   const { mutate: uploadDocument, isPending } = useDocumentUpload();
//   const [uploadTarget, setUploadTarget] = useState<string | null>(null);
//   const [previewFile, setPreviewFile] = useState<File | null>(null);

//   const totalRequired = documents?.length || 0;
//   const available = documents?.filter((d: any) => d.status === 'available').length || 0;
//   const percent = totalRequired > 0 ? Math.round((available / totalRequired) * 100) : 0;

//   const handleFileSelected = (documentName: string, file: File) => {
//     setUploadTarget(documentName);
//     setPreviewFile(file);
//   };

//   const confirmUpload = () => {
//     if (uploadTarget && previewFile) {
//       uploadDocument({ documentName: uploadTarget, file: previewFile });
//       setUploadTarget(null);
//       setPreviewFile(null);
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <main className="mx-auto max-w-5xl px-6 py-10">
//         <h1 className="text-2xl font-bold text-[var(--color-text)]">Your Documents</h1>
//         <p className="mt-1 text-sm text-[var(--color-text-muted)]">
//           Upload documents or photos so we can verify your eligibility readiness
//         </p>

//         <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_260px]">
//           <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">
//             {isLoading ? (
//               <p className="text-sm text-[var(--color-text-muted)]">Loading...</p>
//             ) : !documents || documents.length === 0 ? (
//               <EmptyState title="No documents yet" description="Documents will appear here once schemes require them." />
//             ) : (
//               documents.map((doc: any) => (
//                 <DocumentStatusRow
//                   key={doc._id}
//                   document={doc}
//                   onUploadDocument={(file) => handleFileSelected(doc.documentName, file)}
//                 />
//               ))
//             )}

//             <div className="mt-6 grid gap-4 sm:grid-cols-2">
//               <DocumentUploadBox onFileSelect={(name, file) => handleFileSelected(name, file)} label="Upload PDF Document" />
//               <ImageUploadBox onFileSelect={(name, file) => handleFileSelected(name, file)} label="Upload Photo / ID Proof" />
//             </div>
//           </motion.div>

//           <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-[var(--color-border)] bg-white p-6 text-center card-shadow">
//             <h3 className="mb-4 text-sm font-semibold text-[var(--color-text)]">Overall Readiness</h3>
//             <ReadinessScoreRing percent={percent} />
//             <p className="mt-3 text-xs text-[var(--color-text-muted)]">{available} of {totalRequired} documents ready</p>
//           </motion.div>
//         </div>
//       </main>

//       <UploadPreviewModal
//         isOpen={!!previewFile}
//         file={previewFile}
//         onConfirm={confirmUpload}
//         onCancel={() => { setPreviewFile(null); setUploadTarget(null); }}
//         isUploading={isPending}
//       />

//       <Footer />
//     </>
//   );
// }

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import DocumentStatusRow from '../../components/documents/DocumentStatusRow';
import DocumentUploadBox from '../../components/documents/DocumentUploadBox';
import ImageUploadBox from '../../components/documents/ImageUploadBox';
import UploadPreviewModal from '../../components/documents/UploadPreviewModal';
import ReadinessScoreRing from '../../components/documents/ReadinessScoreRing';
import { useDocuments, useDocumentUpload } from '../../hooks/useDocuments';
import EmptyState from '../../components/common/EmptyState';

export default function DocumentsPage() {
  const { t } = useTranslation('documents');
  const { data: documents, isLoading } = useDocuments();
  const { mutate: uploadDocument, isPending } = useDocumentUpload();
  const [uploadTarget, setUploadTarget] = useState<string | null>(null);
  const [previewFile, setPreviewFile] = useState<File | null>(null);

  const totalRequired = documents?.length || 0;
  const available = documents?.filter((d: any) => d.status === 'available').length || 0;
  const percent = totalRequired > 0 ? Math.round((available / totalRequired) * 100) : 0;

  const handleFileSelected = (documentName: string, file: File) => {
    setUploadTarget(documentName);
    setPreviewFile(file);
  };

  const confirmUpload = () => {
    if (uploadTarget && previewFile) {
      uploadDocument({ documentName: uploadTarget, file: previewFile });
      setUploadTarget(null);
      setPreviewFile(null);
    }
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">{t('title')}</h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">{t('subtitle')}</p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_260px]">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">
            {isLoading ? (
              <p className="text-sm text-[var(--color-text-muted)]">Loading...</p>
            ) : !documents || documents.length === 0 ? (
              <EmptyState title={t('noDocuments')} description={t('noDocumentsDesc')} />
            ) : (
              documents.map((doc: any) => (
                <DocumentStatusRow key={doc._id} document={doc} onUploadDocument={(file) => handleFileSelected(doc.documentName, file)} />
              ))
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <DocumentUploadBox onFileSelect={(name, file) => handleFileSelected(name, file)} label={t('uploadPdf')} />
              <ImageUploadBox onFileSelect={(name, file) => handleFileSelected(name, file)} label={t('uploadPhoto')} />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-[var(--color-border)] bg-white p-6 text-center card-shadow">
            <h3 className="mb-4 text-sm font-semibold text-[var(--color-text)]">{t('overallReadiness')}</h3>
            <ReadinessScoreRing percent={percent} />
            <p className="mt-3 text-xs text-[var(--color-text-muted)]">{t('readySummary', { available, total: totalRequired })}</p>
          </motion.div>
        </div>
      </main>

      <UploadPreviewModal
        isOpen={!!previewFile}
        file={previewFile}
        onConfirm={confirmUpload}
        onCancel={() => { setPreviewFile(null); setUploadTarget(null); }}
        isUploading={isPending}
      />

      <Footer />
    </>
  );
}