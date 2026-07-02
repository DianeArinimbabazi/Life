import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import * as journalApi from '../api/journal';

export function useJournal() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const data = await journalApi.fetchEntries();
      setEntries(data);
    } catch (err) {
      toast.error(err.message || 'Failed to load journal entries');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const create = async (entry) => {
    const created = await journalApi.createEntry(entry);
    await load();
    return created;
  };

  const update = async (id, updates) => {
    await journalApi.updateEntry(id, updates);
    await load();
  };

  const remove = async (id) => {
    await journalApi.deleteEntry(id);
    await load();
  };

  return { entries, loading, create, update, remove, reload: load };
}
