import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { nurseApi } from '../api/nurse.api';
import { useBedStore } from '../store/bedStore';

export function useBedStatus(ward?: string) {
  const { beds, setBeds, updateBed } = useBedStore();

  // Initial fetch via React Query
  const query = useQuery({
    queryKey: ['beds', ward],
    queryFn: () => nurseApi.getBedStatus(ward),
    refetchInterval: 60000, // Fallback polling every minute
  });

  // Sync query data to store
  useEffect(() => {
    if (query.data) {
      setBeds(query.data);
    }
  }, [query.data, setBeds]);

  return {
    beds: Object.values(beds),
    isLoading: query.isLoading,
    error: query.error,
    updateBed,
  };
}
