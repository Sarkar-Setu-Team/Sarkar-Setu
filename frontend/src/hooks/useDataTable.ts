import { useState, useMemo } from 'react';

export function useDataTable<T extends Record<string, any>>(data: T[] = [], searchKeys: string[] = []) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const filtered = useMemo(() => {
    let result = data;

    if (search) {
      result = result.filter((row) =>
        searchKeys.some((key) => String(row[key] || '').toLowerCase().includes(search.toLowerCase()))
      );
    }

    if (sortKey) {
      result = [...result].sort((a, b) => {
        if (a[sortKey] < b[sortKey]) return sortDir === 'asc' ? -1 : 1;
        if (a[sortKey] > b[sortKey]) return sortDir === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [data, search, sortKey, sortDir]);

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  return { filtered, search, setSearch, sortKey, sortDir, toggleSort };
}