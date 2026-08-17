import { useQuery } from '@tanstack/react-query';
import schemeService from '../services/schemeService';

interface SchemeFilters {
  category?: string;
  state?: string;
  search?: string;
}

export function useSchemes(filters: SchemeFilters = {}) {
  return useQuery({
    queryKey: ['schemes', filters],
    queryFn: () => schemeService.list(filters),
  });
}

export function useSchemeDetail(schemeId: string) {
  return useQuery({
    queryKey: ['scheme', schemeId],
    queryFn: () => schemeService.getById(schemeId),
    enabled: !!schemeId,
  });
}