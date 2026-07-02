import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import * as authApi from '../../api/auth';
import { Input } from '../../components/shared/Input';
import { validatePassword, validatePasswordMatch } from '../../utils/validators';

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const token = searchParams.get('token');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const pwError = validatePassword(password);
    if (pwError) { setError(pwError); return; }

    const matchError = validatePasswordMatch(password, confirm);
    if (matchError) { setError(matchError); return; }

    setLoading(true);
    try {
      await authApi.resetPassword(token, password);
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-page flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-rose-500 to-mauve-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-rose-200 dark:shadow-rose-900/30">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-primary">Reset your password</h1>
          <p className="text-secondary text-sm mt-1">Enter your new password below.</p>
        </div>

        <div className="bg-card border border-themed rounded-2xl p-6 md:p-8 shadow-lg">
          {!token ? (
            <div className="text-center py-4">
              <p className="text-rose-500 font-semibold">Invalid or missing reset token</p>
              <p className="text-secondary text-sm mt-2">
                <Link to="/forgot-password" className="text-rose-500 hover:text-rose-600 dark:text-rose-400 transition">Request a new reset link</Link>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="New Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 6 characters"
              />
              <Input
                label="Confirm New Password"
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Re-enter your password"
              />
              {error && <p className="text-rose-500 text-sm">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-rose-500 to-mauve-500 hover:from-rose-600 hover:to-mauve-600 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition shadow-md shadow-rose-200 dark:shadow-rose-900/30"
              >
                {loading ? 'Resetting...' : 'Reset Password'}
              </button>
            </form>
          )}
        </div>

        <div className="flex justify-end mt-4">
          <button
            onClick={toggleTheme}
            className="text-muted hover:text-primary transition text-lg p-2 rounded-lg hover:bg-elevated"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? '\u{2600}' : '\u{1F319}'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
