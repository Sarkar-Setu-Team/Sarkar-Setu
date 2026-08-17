import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import renewalService from '../services/renewalService';

export function useRenewals() {
  return useQuery({
    queryKey: ['renewals'],
    queryFn: renewalService.getMyRenewals,
  });
}

export function useToggleRenewalReminder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, enabled }: { id: string; enabled: boolean }) =>
      renewalService.toggleReminder(id, enabled),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['renewals'] }),
  });
}