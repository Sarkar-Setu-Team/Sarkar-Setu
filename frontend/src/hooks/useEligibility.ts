import { useQuery } from '@tanstack/react-query';
import eligibilityService from '../services/eligibilityService';

export function useEligibilityCheck(schemeId: string) {
  return useQuery({
    queryKey: ['eligibility', schemeId],
    queryFn: () => eligibilityService.checkEligibility(schemeId),
    enabled: !!schemeId,
  });
}

export function useAllEligibleSchemes() {
  return useQuery({
    queryKey: ['eligible-schemes'],
    queryFn: eligibilityService.checkAllEligibleSchemes,
  });
}