import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import * as tasksApi from '../api/tasks';

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const data = await tasksApi.fetchTasks();
      setTasks(data);
    } catch (err) {
      toast.error(err.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const create = async (task) => {
    await tasksApi.createTask(task);
    await load();
  };

  const toggle = async (id, done) => {
    await tasksApi.toggleTask(id, done);
    await load();
  };

  const update = async (id, updates) => {
    await tasksApi.updateTask(id, updates);
    await load();
  };

  const remove = async (id) => {
    await tasksApi.deleteTask(id);
    await load();
  };

  return { tasks, loading, create, toggle, update, remove, reload: load };
}
