import { useParams } from 'react-router-dom';
import { useMutation} from '@tanstack/react-query';
import AdminSidebar from '../../../components/admin/AdminSidebar';
import AdminTopbar from '../../../components/admin/AdminTopbar';
import EligibilityRuleBuilder from '../../../components/admin/EligibilityRuleBuilder';
import DocumentRequirementForm from '../../../components/admin/DocumentRequirementForm';
import DeadlineForm from '../../../components/admin/DeadlineForm';
import adminService from '../../../services/adminService';
import api from '../../../services/api';
import { useSchemeDetail } from '../../../hooks/useSchemes';
import Loader from '../../../components/common/Loader';
import Tabs from '../../../components/common/Tabs';

export default function EligibilityRuleBuilderPage() {
  const { id } = useParams();
  const { data: scheme, isLoading } = useSchemeDetail(id!);

  const ruleMutation = useMutation({
    mutationFn: (data: any) => adminService.createEligibilityRule({ schemeId: id, ...data }),
  });

  const docMutation = useMutation({
    mutationFn: (requirements: any[]) =>
      Promise.all(requirements.map((r) => api.post('/document-requirements', { schemeId: id, ...r }))),
  });

  const deadlineMutation = useMutation({
    mutationFn: (data: any) => api.post('/deadlines', data),
  });

  if (isLoading || !scheme) return <Loader fullScreen />;

  const tabs = [
    {
      label: 'Eligibility Rules',
      content: (
        <EligibilityRuleBuilder
          schemeId={id!}
          onSave={ruleMutation.mutate}
          isSaving={ruleMutation.isPending}
        />
      ),
    },
    {
      label: 'Documents',
      content: <DocumentRequirementForm onSave={docMutation.mutate} isSaving={docMutation.isPending} />,
    },
    {
      label: 'Deadline',
      content: <DeadlineForm schemeId={id!} onSave={deadlineMutation.mutate} isSaving={deadlineMutation.isPending} />,
    },
  ];

  return (
    <div>
      <AdminSidebar />
      <div className="ml-[240px]">
        <AdminTopbar />
        <main className="max-w-2xl p-6">
          <h1 className="mb-1 text-2xl font-bold text-[var(--color-text)]">{scheme.name}</h1>
          <p className="mb-6 text-sm text-[var(--color-text-muted)]">Configure eligibility, documents, and deadlines</p>
          <Tabs tabs={tabs} />
        </main>
      </div>
    </div>
  );
}