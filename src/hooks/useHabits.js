import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import * as habitsApi from '../api/habits';

export function useHabits() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const data = await habitsApi.fetchHabits();
      setHabits(data);
    } catch (err) {
      toast.error(err.message || 'Failed to load habits');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const create = async (habit) => {
    await habitsApi.createHabit(habit);
    await load();
  };

  const checkIn = async (id) => {
    await habitsApi.checkInHabit(id);
    await load();
  };

  const update = async (id, updates) => {
    await habitsApi.updateHabit(id, updates);
    await load();
  };

  const remove = async (id) => {
    await habitsApi.deleteHabit(id);
    await load();
  };

  return { habits, loading, create, checkIn, update, remove, reload: load };
}
