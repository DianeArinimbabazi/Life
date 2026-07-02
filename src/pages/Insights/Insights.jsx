import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import Sidebar from '../../components/Sidebar';
import { fetchInsights } from '../../api/insights';
import { WEEK_DAYS } from '../../constants';
import { getCurrentDayIndex } from '../../utils/formatters';
import { Spinner } from '../../components/shared/Spinner';

function BarChart({ data, labels, color = '#3b82f6', highlightIndex }) {
  const max = Math.max(...data, 1);
  return (
    <div className="flex items-end gap-2 h-28">
      {data.map((v, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div
            className="w-full rounded-t-md transition-all duration-500"
            style={{
              height: `${(v / max) * 100}%`,
              background: i === highlightIndex ? '#22d3ee' : color,
              opacity: i > 4 ? 0.55 : 1,
            }}
          />
          <span className="text-secondary text-xs">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

function Insights() {
  const [range, setRange] = useState('Week');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    bestStreak: 0,
    tasksThisWeek: 0,
    totalTasks: 0,
    avgStrength: 0,
    journalCount: 0,
    habits: [],
    taskHistory: [0, 0, 0, 0, 0, 0, 0],
    habitHistory: [0, 0, 0, 0, 0, 0, 0],
    moodHistory: [0, 0, 0, 0, 0, 0, 0],
  });

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = async () => {
    try {
      const data = await fetchInsights();
      setStats(data);
    } catch (err) {
      toast.error(err.message || 'Failed to load insights');
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { icon: '\u{1F525}', label: 'Current Streak', value: `${stats.bestStreak} Days`, sub: 'Max across habits', color: 'text-orange-400' },
    { icon: '\u{2705}', label: 'Tasks Completed', value: `${stats.tasksThisWeek} / ${stats.totalTasks}`, sub: `${stats.totalTasks > 0 ? Math.round((stats.tasksThisWeek / stats.totalTasks) * 100) : 0}% completion`, color: 'text-green-400' },
    { icon: '\u{1F4AA}', label: 'Habit Strength', value: `${stats.avgStrength}%`, sub: 'Overall momentum', color: 'text-rose-500' },
    { icon: '\u{1F4D3}', label: 'Journal Entries', value: `${stats.journalCount} Total`, sub: 'Life reflections', color: 'text-purple-400' },
  ];

  if (loading) return <Spinner className="min-h-screen bg-page" />;

  const currentDayIdx = getCurrentDayIndex();

  return (
    <div className="bg-page min-h-screen text-primary flex flex-col md:flex-row">
      <Sidebar />
      <div className="md:ml-56 flex-1 p-4 md:p-6 pt-16 md:pt-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="text-center sm:text-left">
            <h1 className="text-xl md:text-2xl font-bold">Insights</h1>
            <p className="text-secondary text-xs md:text-sm mt-1">Your real-time performance analytics</p>
          </div>
          <div className="flex justify-center border border-themed rounded-lg overflow-hidden text-xs md:text-sm self-center">
            {['Week', 'Month', 'Year'].map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-4 py-2 transition ${range === r ? 'bg-rose-500 text-white' : 'text-secondary hover:text-primary'}`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {statCards.map((s) => (
            <div key={s.label} className="bg-card border border-themed rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{s.icon}</span>
                <span className="text-secondary text-[10px] md:text-xs uppercase">{s.label}</span>
              </div>
              <p className={`text-xl md:text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-secondary text-[10px] md:text-xs mt-1">{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-card border border-themed rounded-2xl p-5">
            <h3 className="text-primary font-semibold mb-1">Tasks Distribution</h3>
            <p className="text-secondary text-xs mb-4">Volume by day</p>
            <BarChart data={stats.taskHistory} labels={WEEK_DAYS} color="#3b82f6" highlightIndex={currentDayIdx} />
          </div>

          <div className="bg-card border border-themed rounded-2xl p-5">
            <h3 className="text-primary font-semibold mb-1">Habit Consistency</h3>
            <p className="text-secondary text-xs mb-4">% completion per day</p>
            <BarChart data={stats.habitHistory} labels={WEEK_DAYS} color="#8b5cf6" highlightIndex={currentDayIdx} />
          </div>

          <div className="bg-card border border-themed rounded-2xl p-5">
            <h3 className="text-primary font-semibold mb-1">Mood Tracker</h3>
            <p className="text-secondary text-xs mb-4">Real score from Journal</p>
            <div className="flex items-end gap-2 h-28">
              {stats.moodHistory.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-md transition-all duration-500"
                    style={{
                      height: `${(v / 10) * 100}%`,
                      background: v >= 8 ? '#22c55e' : v >= 6 ? '#3b82f6' : v > 0 ? '#f59e0b' : '#1f2937',
                    }}
                  />
                  <span className="text-secondary text-[10px]">{WEEK_DAYS[i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-card border border-themed rounded-2xl p-5">
            <h3 className="text-primary font-semibold mb-4">Top Habits by Streak</h3>
            <div className="space-y-4">
              {stats.habits.length > 0 ? stats.habits.sort((a, b) => b.streak - a.streak).slice(0, 5).map((h) => (
                <div key={h.id}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-secondary text-sm">{h.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-orange-400 text-xs">{'\u{1F525}'} {h.streak}d</span>
                      <span className="text-rose-500 text-xs">{h.strength}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-elevated rounded-full h-1.5">
                    <div className="h-1.5 rounded-full bg-rose-500 transition-all duration-1000" style={{ width: `${h.strength}%` }} />
                  </div>
                </div>
              )) : (
                <p className="text-muted text-sm text-center py-8 italic">No habits tracking yet.</p>
              )}
            </div>
          </div>

          <div className="bg-card border border-themed rounded-2xl p-5">
            <h3 className="text-primary font-semibold mb-1">Performance</h3>
            <p className="text-secondary text-xs mb-4">Total impact score</p>
            <div className="text-center py-6">
              <p className="text-5xl font-bold text-rose-500 mb-2">
                {Math.round((stats.tasksThisWeek * 10) + (stats.avgStrength * stats.bestStreak))}
              </p>
              <p className="text-secondary text-sm">HUB POINTS</p>
            </div>
            <div className="mt-4 pt-4 border-t border-themed flex items-center justify-between">
              <span className="text-secondary text-xs">Calculated automatically</span>
              <span className="text-cyan-400 font-bold">LIVE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Insights;
