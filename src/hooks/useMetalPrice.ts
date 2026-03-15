import { useCallback, useEffect, useState } from 'react';
import { MetalPrice } from '../data/mockMetals';
import { MetalKey } from '../navigation/types';
import { fetchMetalPrice } from '../services/metalsApi';

export const useMetalPrice = (metalKey: MetalKey) => {
  const [data, setData] = useState<MetalPrice | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (isRefresh = false) => {
    try {
      setError(null);
      isRefresh ? setRefreshing(true) : setLoading(true);
      const response = await fetchMetalPrice(metalKey);
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      isRefresh ? setRefreshing(false) : setLoading(false);
    }
  }, [metalKey]);

  useEffect(() => {
    load();
  }, [load]);

  return {
    data,
    loading,
    refreshing,
    error,
    reload: () => load(false),
    refresh: () => load(true),
  };
};
