import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import documentService from '../services/documentService';

export function useDocuments() {
  return useQuery({
    queryKey: ['documents'],
    queryFn: documentService.listMyDocuments,
  });
}

export function useDocumentUpload() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ documentName, file }: { documentName: string; file: File }) =>
      documentService.uploadDocument(documentName, file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
  });
}

export function useReadiness(schemeId: string) {
  return useQuery({
    queryKey: ['readiness', schemeId],
    queryFn: () => documentService.getReadiness(schemeId),
    enabled: !!schemeId,
  });
}