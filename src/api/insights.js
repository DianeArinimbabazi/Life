import api from './client';

export async function fetchInsights() {
  return api.get('/insights');
}
