import api from './client';

export async function fetchTasks() {
  return api.get('/tasks');
}

export async function createTask(task) {
  return api.post('/tasks', task);
}

export async function updateTask(id, updates) {
  return api.patch(`/tasks/${id}`, updates);
}

export async function toggleTask(id, done) {
  return api.patch(`/tasks/${id}`, { done });
}

export async function deleteTask(id) {
  return api.del(`/tasks/${id}`);
}
