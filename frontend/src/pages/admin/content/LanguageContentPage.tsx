import { useQuery, useMutation } from '@tanstack/react-query';
import AdminSidebar from '../../../components/admin/AdminSidebar';
import AdminTopbar from '../../../components/admin/AdminTopbar';
import LanguageContentEditor from '../../../components/admin/LanguageContentEditor';
import api from '../../../services/api';
import Loader from '../../../components/common/Loader';

export default function LanguageContentPage() {
  const { data: content, isLoading } = useQuery({
    queryKey: ['language-content'],
    queryFn: async () => (await api.get('/language-content')).data,
  });

  const mutation = useMutation({
    mutationFn: ({ key, translations }: { key: string; translations: any }) =>
      api.put(`/language-content/${key}`, { translations }),
  });

  return (
    <div>
      <AdminSidebar />
      <div className="ml-[240px]">
        <AdminTopbar />
        <main className="max-w-2xl p-6">
          <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Language Content</h1>
          {isLoading ? <Loader /> : (
            <div className="space-y-3">
              {content?.map((item: any) => (
                <LanguageContentEditor
                  key={item.key}
                  item={item}
                  onSave={(translations) => mutation.mutate({ key: item.key, translations })}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}