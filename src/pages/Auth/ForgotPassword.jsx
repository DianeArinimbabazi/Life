import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import * as authApi from '../../api/auth';
import { Input } from '../../components/shared/Input';
import { validateEmail } from '../../utils/validators';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const emailErr = validateEmail(email);
    if (emailErr) { setError(emailErr); return; }

    setLoading(true);
    try {
      await authApi.forgotPassword(email);
      setSent(true);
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
          <h1 className="text-2xl font-bold text-primary">Forgot password?</h1>
          <p className="text-secondary text-sm mt-1">Enter your email and we'll send you a reset link.</p>
        </div>

        <div className="bg-card border border-themed rounded-2xl p-6 md:p-8 shadow-lg">
          {sent ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">{'\u{2709}'}</span>
              </div>
              <p className="text-rose-500 font-semibold text-lg">Reset link sent!</p>
              <p className="text-secondary text-sm mt-2">Check your email inbox and follow the instructions.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Email address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
              />
              {error && <p className="text-rose-500 text-sm">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-rose-500 to-mauve-500 hover:from-rose-600 hover:to-mauve-600 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition shadow-md shadow-rose-200 dark:shadow-rose-900/30"
              >
                {loading ? 'Sending...' : 'Send reset link'}
              </button>
            </form>
          )}
        </div>

        <div className="bg-card border border-themed rounded-2xl p-5 mt-4 text-center shadow-lg">
          <Link to="/login" className="text-secondary hover:text-primary transition text-sm flex items-center justify-center gap-1">
            {'\u2190'} Back to Login
          </Link>
          <p className="text-muted text-xs mt-2">
            Don't have an account?{' '}
            <Link to="/register" className="text-rose-500 hover:text-rose-600 dark:text-rose-400 transition">Sign up</Link>
          </p>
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

export default ForgotPassword;
