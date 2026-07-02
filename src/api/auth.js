import api from './client';

export async function register(email, password, fullName) {
  const data = await api.post('/auth/register', { email, password, full_name: fullName });
  api.setToken(data.token);
  return data.user;
}

export async function login(email, password) {
  const data = await api.post('/auth/login', { email, password });
  api.setToken(data.token);
  return data.user;
}

export async function getMe() {
  return api.get('/auth/me');
}

export async function updateMe(updates) {
  const data = await api.patch('/auth/me', updates);
  return data;
}

export async function forgotPassword(email) {
  return api.post('/auth/forgot-password', { email });
}

export async function resetPassword(token, password) {
  return api.post('/auth/reset-password', { token, password });
}

export async function logout() {
  api.setToken(null);
}

export async function deleteAccount() {
  const data = await api.del('/auth/me');
  api.setToken(null);
  return data;
}
