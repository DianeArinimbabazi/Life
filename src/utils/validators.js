export function validateRequired(value, label) {
  if (!value || !value.trim()) return `${label} is required`;
  return null;
}

export function validateEmail(email) {
  if (!email) return 'Email is required';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Invalid email address';
  return null;
}

export function validatePassword(password) {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  return null;
}

export function validatePasswordMatch(password, confirm) {
  if (password !== confirm) return 'Passwords do not match';
  return null;
}
