import api from './client';

export async function fetchEntries() {
  return api.get('/journal');
}

export async function createEntry(entry) {
  return api.post('/journal', entry);
}

export async function updateEntry(id, updates) {
  return api.patch(`/journal/${id}`, updates);
}

export async function deleteEntry(id) {
  return api.del(`/journal/${id}`);
}
