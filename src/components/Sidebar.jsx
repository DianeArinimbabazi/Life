import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { NAV_ITEMS } from '../constants';
import { getDisplayName, getInitials } from '../utils/formatters';

export default function Sidebar() {
  const location = useLocation();
  const { user, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const displayName = getDisplayName(user);
  const initial = getInitials(displayName);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 bg-gradient-to-r from-rose-500 to-mauve-500 text-white p-2 rounded-lg shadow-lg"
      >
        {isOpen ? '\u{2715}' : '\u{2630}'}
      </button>

      {isOpen && (
        <div onClick={() => setIsOpen(false)} className="md:hidden fixed inset-0 bg-black/60 z-40" />
      )}

      <aside className={`fixed left-0 top-0 h-screen w-56 bg-sidebar border-r border-themed flex flex-col justify-between py-6 px-4 z-40 transition-transform duration-300 md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div>
          <div className="flex items-center gap-2 mb-8 px-2">
            <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-mauve-500 rounded-lg flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <span className="text-primary font-bold text-lg">Life Hub</span>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${location.pathname === item.path ? 'bg-gradient-to-r from-rose-500 to-mauve-500 text-white' : 'text-secondary hover:text-primary hover:bg-elevated'}`}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="space-y-1">
          <Link
            to="/settings"
            onClick={() => setIsOpen(false)}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${location.pathname === '/settings' ? 'bg-gradient-to-r from-rose-500 to-mauve-500 text-white' : 'text-secondary hover:text-primary hover:bg-elevated'}`}
          >
            <span>{'\u{2699}'}</span>
            Settings
          </Link>
          <button
            onClick={signOut}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-rose-500 hover:text-rose-400 hover:bg-elevated transition w-full text-left"
          >
            <span>{'\u{21E4}'}</span>
            Log Out
          </button>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-secondary hover:text-primary hover:bg-elevated transition w-full text-left"
          >
            <span>{theme === 'dark' ? '\u{2600}' : '\u{1F319}'}</span>
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
          <div className="flex items-center gap-3 px-3 py-2 mt-2 border-t border-themed pt-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-500 to-mauve-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">{initial}</div>
            <div className="min-w-0">
              <p className="text-primary text-sm font-medium truncate">{displayName}</p>
              <p className="text-muted text-xs truncate">{user?.email || ''}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
