import api from './client';

export async function fetchHabits() {
  return api.get('/habits');
}

export async function createHabit(habit) {
  return api.post('/habits', habit);
}

export async function updateHabit(id, updates) {
  return api.patch(`/habits/${id}`, updates);
}

export async function checkInHabit(id) {
  return api.patch(`/habits/${id}/checkin`);
}

export async function deleteHabit(id) {
  return api.del(`/habits/${id}`);
}
