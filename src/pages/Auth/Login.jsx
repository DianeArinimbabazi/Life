import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Input } from '../../components/shared/Input';
import { validateEmail } from '../../utils/validators';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user, login } = useAuth();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const emailErr = validateEmail(email);
    if (emailErr) { setError(emailErr); return; }
    if (!password) { setError('Password is required.'); return; }

    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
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
          <h1 className="text-2xl font-bold text-primary">Welcome back</h1>
          <p className="text-secondary text-sm mt-1">Enter your credentials to access your dashboard.</p>
        </div>

        <div className="bg-card border border-themed rounded-2xl p-6 md:p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
            />
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-sm text-secondary">Password</label>
                <Link to="/forgot-password" className="text-sm text-rose-500 hover:text-rose-600 dark:text-rose-400 transition">Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={'\u{2022}\u{2022}\u{2022}\u{2022}\u{2022}\u{2022}\u{2022}\u{2022}'}
                  className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-lg px-4 py-3 text-primary placeholder-muted focus:outline-none focus:border-[var(--input-focus)] focus:ring-1 focus:ring-[var(--input-focus)] transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-muted hover:text-primary transition text-sm"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
            {error && <p className="text-rose-500 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-rose-500 to-mauve-500 hover:from-rose-600 hover:to-mauve-600 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition shadow-md shadow-rose-200 dark:shadow-rose-900/30"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-themed text-center">
            <p className="text-secondary text-sm">
              Don't have an account yet?{' '}
              <Link to="/register" className="text-rose-500 hover:text-rose-600 dark:text-rose-400 font-semibold transition">Sign up for free</Link>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-6">
          <p className="text-muted text-xs">SECURED BY LIFE HUB &copy; {new Date().getFullYear()}</p>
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

export default Login;
