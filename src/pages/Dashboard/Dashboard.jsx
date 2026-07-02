import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { fetchTasks } from '../../api/tasks';
import { fetchHabits } from '../../api/habits';
import { fetchEntries } from '../../api/journal';
import { getDisplayName, formatDateShort } from '../../utils/formatters';
import { Spinner } from '../../components/shared/Spinner';

function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [habits, setHabits] = useState([]);
  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [taskData, habitData, journalData] = await Promise.all([
      fetchTasks().catch(() => []),
      fetchHabits().catch(() => []),
      fetchEntries().catch(() => []),
    ]);
    setTasks(taskData.slice(0, 5));
    setHabits(habitData.slice(0, 6));
    setJournals(journalData.slice(0, 2));
    setLoading(false);
  };

  const displayName = getDisplayName(user);
  const remainingTasksCount = tasks.filter(t => !t.done).length;
  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 18) return 'Good Afternoon';
    return 'Good Evening';
  })();

  if (loading) return <Spinner className="min-h-screen bg-page" />;

  return (
    <div className="bg-page min-h-screen text-primary flex flex-col md:flex-row">
      <Sidebar />
      <div className="flex-1 p-4 md:p-6 md:ml-56 w-full max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pt-12 md:pt-0">
          <div className="hidden md:flex items-center gap-3 bg-card border border-themed rounded-lg px-4 py-2 w-full md:w-80">
            <span className="text-secondary text-sm">{'\u{1F50D}'}</span>
            <input
              type="text"
              placeholder="Search tasks, habits..."
              className="bg-transparent text-primary text-sm w-full focus:outline-none placeholder-muted"
            />
          </div>
          <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto">
            <span className="text-secondary text-xs md:text-sm">
              Best Streak: {habits.length > 0 ? Math.max(...habits.map(h => h.streak)) : 0} Days {'\u{1F525}'}
            </span>
            <button onClick={() => navigate('/tasks')} className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition">
              + New Task
            </button>
          </div>
        </div>

        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-center md:text-left">
            {greeting}, {displayName} {'\u{1F44B}'}
          </h1>
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mt-1 text-center md:text-left">
            <span className="text-secondary text-xs md:text-sm">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </span>
            <span className="text-rose-500 text-xs md:text-sm italic">&ldquo;Focus on progress, not perfection.&rdquo;</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-card border border-themed rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-primary font-semibold">Recent Tasks</h3>
                <p className="text-secondary text-xs">{remainingTasksCount} tasks remaining</p>
              </div>
              <button onClick={() => navigate('/tasks')} className="text-rose-500 text-xs hover:text-rose-400">View All</button>
            </div>
            <div className="space-y-3">
              {tasks.length > 0 ? tasks.map((task) => (
                <div key={task.id} className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded border-2 flex items-center justify-center text-xs flex-shrink-0 ${task.done ? 'bg-rose-500 border-rose-500 text-white' : 'border-gray-600'}`}>
                    {task.done && '\u{2713}'}
                  </div>
                  <span className={`text-sm flex-1 truncate ${task.done ? 'line-through text-secondary' : 'text-secondary'}`}>{task.title}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                    task.priority === 'High' ? 'bg-red-900 text-red-300' :
                    task.priority === 'Medium' ? 'bg-yellow-900 text-yellow-300' :
                    'bg-elevated text-secondary'
                  }`}>{task.priority}</span>
                </div>
              )) : (
                <p className="text-muted text-sm text-center py-4">No tasks yet.</p>
              )}
            </div>
          </div>

          <div className="bg-card border border-themed rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-primary font-semibold">Habit Strength</h3>
              <button onClick={() => navigate('/habits')} className="text-rose-500 text-xs hover:text-rose-400">Track</button>
            </div>
            <div className="space-y-3">
              {habits.length > 0 ? habits.map((habit) => (
                <div key={habit.id}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-secondary truncate w-32">{habit.name}</span>
                    <span className="text-rose-500">{habit.strength}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-1">
                    <div className="bg-rose-500 h-1 rounded-full transition-all duration-500" style={{ width: `${habit.strength}%` }} />
                  </div>
                </div>
              )) : (
                <p className="text-muted text-sm text-center py-4">No habits yet.</p>
              )}
            </div>
          </div>

          <div className="bg-card border border-themed rounded-2xl p-5">
            <h3 className="text-primary font-semibold mb-1">Performance</h3>
            <p className="text-secondary text-xs mb-4">Overall Completion</p>
            <div className="flex items-center justify-center my-4">
              <div className="relative w-28 h-28">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#1f2937" strokeWidth="10" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#3b82f6" strokeWidth="10"
                    strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * (habits.reduce((acc, h) => acc + h.strength, 0) / (habits.length || 1)) / 100)} />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-primary">
                    {habits.length > 0 ? Math.round(habits.reduce((acc, h) => acc + h.strength, 0) / habits.length) : 0}%
                  </span>
                  <span className="text-secondary text-[10px]">STRENGTH</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-2">
              <div className="text-center">
                <p className="text-secondary text-[10px]">TASKS</p>
                <p className="text-primary font-bold text-lg">{tasks.length}</p>
              </div>
              <div className="text-center">
                <p className="text-secondary text-[10px]">ENTRIES</p>
                <p className="text-primary font-bold text-lg">{journals.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-card border border-themed rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-primary font-semibold">Recent Journal</h3>
                <p className="text-secondary text-xs">Daily reflections and thoughts</p>
              </div>
              <button onClick={() => navigate('/journal')} className="text-rose-500 text-xs hover:text-rose-400">View All</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {journals.length > 0 ? journals.map((j) => (
                <div key={j.id} className="bg-page rounded-xl p-4 border border-themed">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-secondary text-[10px]">{formatDateShort(j.created_at)}</span>
                    <div className="flex items-center gap-2">
                      {j.mood_score && (
                        <span className="text-xs">
                          {j.mood_score >= 8 ? '\u{1F929}' : j.mood_score >= 6 ? '\u{1F642}' : j.mood_score >= 4 ? '\u{1F615}' : '\u{1F62B}'}
                        </span>
                      )}
                      <span className="text-[10px] bg-rose-900 text-rose-300 px-2 py-0.5 rounded-full">{j.tag}</span>
                    </div>
                  </div>
                  <h4 className="text-primary font-semibold text-sm mb-1 truncate">{j.title}</h4>
                  <p className="text-secondary text-xs line-clamp-2">{j.content}</p>
                </div>
              )) : (
                <div className="col-span-2 text-center py-6 border border-dashed border-themed rounded-xl">
                  <p className="text-muted text-sm italic">Write your first reflection today</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-card border border-themed rounded-2xl p-5">
            <h3 className="text-primary font-semibold mb-1">Quick Actions</h3>
            <p className="text-secondary text-xs mb-4">One-tap navigation</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'TASKS', path: '/tasks', icon: '\u{2611}' },
                { label: 'HABITS', path: '/habits', icon: '\u{1F525}' },
                { label: 'JOURNAL', path: '/journal', icon: '\u{1F4D3}' },
                { label: 'INSIGHTS', path: '/insights', icon: '\u{2197}' },
              ].map((action) => (
                <button key={action.label} onClick={() => navigate(action.path)} className="bg-page border border-themed rounded-xl p-3 flex flex-col items-center gap-1 hover:border-rose-600 transition group">
                  <div className="text-xl group-hover:scale-110 transition">{action.icon}</div>
                  <span className="text-secondary text-[10px]">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
