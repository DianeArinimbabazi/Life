import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import * as authApi from '../../api/auth';
import { getDisplayName, getInitials } from '../../utils/formatters';

const tabs = [
  { id: 'profile', label: 'Profile', icon: '\u{1F464}' },
  { id: 'password', label: 'Password & Security', icon: '\u{1F512}' },
  { id: 'notifications', label: 'Notifications', icon: '\u{1F514}' },
  { id: 'appearance', label: 'Appearance', icon: '\u{1F3A8}' },
  { id: 'danger', label: 'Danger Zone', icon: '\u{26A0}' },
];

function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [saving, setSaving] = useState(false);
  const [notifications, setNotifications] = useState({
    emailDigest: true,
    habitReminders: true,
    taskDeadlines: true,
    weeklyReport: false,
  });
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  useEffect(() => {
    if (!user) return navigate('/login');
    setEmail(user.email || '');
    setName(getDisplayName(user));
  }, [user, navigate]);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  const saveProfile = async () => {
    setSaving(true);
    try {
      await authApi.updateMe({ email, full_name: name });
      showMessage('Profile updated successfully.');
    } catch (err) {
      showMessage(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const savePassword = async () => {
    if (!newPassword || !confirmPassword) return showMessage('Please fill in all fields.', 'error');
    if (newPassword !== confirmPassword) return showMessage('Passwords do not match.', 'error');
    if (newPassword.length < 6) return showMessage('Password must be at least 6 characters.', 'error');
    setSaving(true);
    try {
      await authApi.updateMe({ password: newPassword });
      setNewPassword('');
      setConfirmPassword('');
      showMessage('Password updated successfully.');
    } catch (err) {
      showMessage(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const deleteAccount = async () => {
    if (!window.confirm('Are you sure? This cannot be undone.')) return;
    try {
      await authApi.deleteAccount();
      signOut();
      navigate('/');
      toast.success('Account deleted permanently');
    } catch (err) {
      toast.error(err.message || 'Failed to delete account');
    }
  };

  const initial = getInitials(name || user?.email);

  return (
    <div className="bg-page min-h-screen text-primary flex">
      <Sidebar />
      <div className="md:ml-56 flex-1 p-4 md:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-secondary text-sm mt-1">Manage your account, security and preferences</p>
        </div>

        <div className="flex gap-6">
          <div className="w-56 flex-shrink-0">
            <div className="bg-card border border-themed rounded-2xl p-4 mb-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                {initial}
              </div>
              <div className="min-w-0">
                <p className="text-primary text-sm font-semibold truncate">{name || 'Your Name'}</p>
                <p className="text-secondary text-xs truncate">{email}</p>
              </div>
            </div>

            <nav className="bg-card border border-themed rounded-2xl overflow-hidden">
              {tabs.map((tab, i) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition text-left
                    ${i !== tabs.length - 1 ? 'border-b border-themed' : ''}
                    ${activeTab === tab.id
                      ? 'bg-rose-500 text-white'
                      : tab.id === 'danger'
                        ? 'text-red-400 hover:bg-elevated'
                        : 'text-secondary hover:text-primary hover:bg-elevated'
                    }`}
                >
                  <span>{tab.icon}</span>
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>

            <button
              onClick={handleLogout}
              className="w-full mt-4 flex items-center justify-center gap-2 border border-themed text-secondary hover:text-red-400 hover:border-red-800 px-4 py-2.5 rounded-xl text-sm transition"
            >
              <span>{'\u{21E4}'}</span> Log Out
            </button>
          </div>

          <div className="flex-1 min-w-0">
            {message.text && (
              <div className={`mb-4 px-4 py-3 rounded-xl text-sm font-medium ${message.type === 'error' ? 'bg-red-900 border border-red-700 text-red-300' : 'bg-green-900 border border-green-700 text-green-300'}`}>
                {message.text}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-4">
                <div className="bg-card border border-themed rounded-2xl p-6">
                  <h2 className="text-primary font-semibold mb-1">Public Profile</h2>
                  <p className="text-secondary text-xs mb-6">This information will be displayed across your Life Hub workspace.</p>

                  <div className="flex items-center gap-5 mb-6 pb-6 border-b border-themed">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-rose-500 to-mauve-500 flex items-center justify-center text-white text-3xl font-bold">
                      {initial}
                    </div>
                    <div>
                      <p className="text-primary font-semibold text-lg">{name || 'Your Name'}</p>
                      <p className="text-secondary text-sm">{email}</p>
                      <span className="inline-block mt-1 text-xs bg-rose-900 text-rose-300 px-2 py-0.5 rounded-full">Pro Plan</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-secondary text-xs uppercase font-semibold mb-2 block">Full Name</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full bg-page border border-themed rounded-xl px-4 py-3 text-primary placeholder-muted focus:outline-none focus:border-rose-500 transition text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-secondary text-xs uppercase font-semibold mb-2 block">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full bg-page border border-themed rounded-xl px-4 py-3 text-primary placeholder-muted focus:outline-none focus:border-rose-500 transition text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={saveProfile}
                    disabled={saving}
                    className="bg-rose-500 hover:bg-rose-600 disabled:opacity-50 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition"
                  >
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'password' && (
              <div className="space-y-4">
                <div className="bg-card border border-themed rounded-2xl p-6">
                  <h2 className="text-primary font-semibold mb-1">Password & Security</h2>
                  <p className="text-secondary text-xs mb-6">Update your password to keep your account secure.</p>
                  <div className="space-y-4">
                    <div>
                      <label className="text-secondary text-xs uppercase font-semibold mb-2 block">New Password</label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Min. 6 characters"
                        className="w-full bg-page border border-themed rounded-xl px-4 py-3 text-primary placeholder-muted focus:outline-none focus:border-rose-500 transition text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-secondary text-xs uppercase font-semibold mb-2 block">Confirm New Password</label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder={'\u{2022}\u{2022}\u{2022}\u{2022}\u{2022}\u{2022}\u{2022}\u{2022}'}
                        className="w-full bg-page border border-themed rounded-xl px-4 py-3 text-primary placeholder-muted focus:outline-none focus:border-rose-500 transition text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={savePassword}
                    disabled={saving}
                    className="bg-rose-500 hover:bg-rose-600 disabled:opacity-50 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition"
                  >
                    {saving ? 'Updating...' : 'Update Password'}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="bg-card border border-themed rounded-2xl p-6">
                <h2 className="text-primary font-semibold mb-1">Notification Preferences</h2>
                <p className="text-secondary text-xs mb-6">Choose what you want to be notified about.</p>
                <div className="space-y-0">
                  {[
                    { key: 'emailDigest', label: 'Daily Email Digest', desc: 'A morning summary of your tasks and habits', icon: '\u{1F4E7}' },
                    { key: 'habitReminders', label: 'Habit Reminders', desc: 'Reminders for habits you have not completed', icon: '\u{1F501}' },
                    { key: 'taskDeadlines', label: 'Task Deadlines', desc: 'Alerts before your tasks are due', icon: '\u{1F4C5}' },
                    { key: 'weeklyReport', label: 'Weekly Performance Report', desc: 'A detailed report every Sunday', icon: '\u{1F4CA}' },
                  ].map(({ key, label, desc, icon }, i, arr) => (
                    <div key={key} className={`flex items-center justify-between py-4 ${i !== arr.length - 1 ? 'border-b border-themed' : ''}`}>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-page rounded-lg flex items-center justify-center text-lg">{icon}</div>
                        <div>
                          <p className="text-primary text-sm font-medium">{label}</p>
                          <p className="text-secondary text-xs">{desc}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setNotifications(n => ({ ...n, [key]: !n[key] }))}
                        className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0 ${notifications[key] ? 'bg-rose-500' : 'bg-gray-700'}`}
                      >
                        <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${notifications[key] ? 'left-6' : 'left-1'}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="bg-card border border-themed rounded-2xl p-6">
                <h2 className="text-primary font-semibold mb-1">Appearance</h2>
                <p className="text-secondary text-xs mb-6">Customize how Life Hub looks for you.</p>
                <div>
                  <label className="text-secondary text-xs uppercase font-semibold mb-3 block">Theme</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: 'Dark', bg: '#0d1117', active: true },
                      { label: 'Darker', bg: '#090d12', active: false },
                      { label: 'Midnight', bg: '#06080d', active: false },
                    ].map((theme) => (
                      <button
                        key={theme.label}
                        className={`rounded-xl p-4 border-2 transition text-sm font-medium ${theme.active ? 'border-rose-500 text-primary' : 'border-themed text-secondary hover:border-rose-300 dark:hover:border-rose-700'}`}
                        style={{ background: theme.bg }}
                      >
                        {theme.label}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-muted text-xs mt-6">More appearance options coming soon.</p>
              </div>
            )}

            {activeTab === 'danger' && (
              <div className="space-y-4">
                <div className="bg-card border border-red-900 rounded-2xl p-6">
                  <h2 className="text-red-400 font-semibold mb-1">Danger Zone</h2>
                  <p className="text-secondary text-xs mb-6">These actions are permanent and cannot be undone.</p>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-page rounded-xl border border-themed">
                      <div>
                        <p className="text-primary text-sm font-semibold">Export My Data</p>
                        <p className="text-secondary text-xs mt-0.5">Download all your tasks, habits and journal entries</p>
                      </div>
                      <button className="border border-themed text-secondary hover:text-primary hover:border-rose-300 dark:hover:border-rose-700 px-4 py-2 rounded-lg text-sm transition">
                        Export
                      </button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-page rounded-xl border border-red-900">
                      <div>
                        <p className="text-primary text-sm font-semibold">Delete Account</p>
                        <p className="text-secondary text-xs mt-0.5">Permanently delete your account and all associated data</p>
                      </div>
                      <button
                        onClick={deleteAccount}
                        className="bg-red-900 hover:bg-red-800 text-red-300 px-4 py-2 rounded-lg text-sm font-semibold transition"
                      >
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
