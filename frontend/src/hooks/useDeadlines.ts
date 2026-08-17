import { useQuery } from '@tanstack/react-query';
import deadlineService from '../services/deadlineService';

export function useDeadlines() {
  return useQuery({
    queryKey: ['deadlines'],
    queryFn: deadlineService.getMyDeadlines,
  });
}