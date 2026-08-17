import { useReadiness } from '../../hooks/useDocuments';
import DocumentStatusRow from './DocumentStatusRow';
import SkeletonLoader from '../common/SkeletonLoader';

export default function DocumentChecklist({ schemeId }: { schemeId: string; readiness?: any }) {
  const { data: readiness, isLoading } = useReadiness(schemeId);

  if (isLoading) return <SkeletonLoader className="h-32 w-full" />;

  return (
    <div>
      {readiness?.breakdown?.map((doc: any) => (
        <DocumentStatusRow
          key={doc.documentName}
          document={{ _id: doc.documentName, documentName: doc.documentName, status: doc.status }}
          onUploadDocument={() => {}}
        />
      ))}
    </div>
  );
}