import { useState } from 'react';
import toast from 'react-hot-toast';
import Sidebar from '../../components/Sidebar';
import { useHabits } from '../../hooks/useHabits';
import { HABIT_CATEGORIES, HABIT_GOALS, WEEK_DAYS } from '../../constants';
import { categoryColor } from '../../utils/formatters';
import { Spinner } from '../../components/shared/Spinner';
import { Modal } from '../../components/shared/Modal';
import { Button } from '../../components/shared/Button';

const emptyHabit = { name: '', category: 'Health', goal: 'Daily' };

function Habits() {
  const { habits, loading, create, checkIn, update, remove } = useHabits();
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(emptyHabit);

  const topPerformer = habits.length > 0 ? habits.reduce((a, b) => a.streak > b.streak ? a : b) : null;
  const weeklyConsistency = habits.length > 0 ? Math.round(habits.reduce((acc, h) => acc + h.strength, 0) / habits.length) : 0;

  const saveHabit = async () => {
    if (!form.name) return;
    try {
      if (isEditing && form.id) {
        await update(form.id, { name: form.name, category: form.category, goal: form.goal });
        toast.success('Habit updated');
      } else {
        await create(form);
        toast.success('New habit added');
      }
      closeModal();
    } catch {
      toast.error('Failed to save habit');
    }
  };

  const deleteHabit = async (id) => {
    if (!window.confirm('Are you sure you want to delete this habit? All progress will be lost.')) return;
    try {
      await remove(id);
      toast.success('Habit removed');
    } catch {
      toast.error('Failed to remove habit');
    }
  };

  const handleCheckIn = async (habit) => {
    try {
      await checkIn(habit.id);
      toast.success('Momentum +1! \u{1F525}', { icon: '\u{1F525}' });
    } catch {
      toast.error('Failed to check in');
    }
  };

  const openEditModal = (habit) => {
    setForm(habit);
    setIsEditing(true);
    setShowModal(true);
  };

  const openCreateModal = () => {
    setForm(emptyHabit);
    setIsEditing(false);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setForm(emptyHabit);
  };

  if (loading) return <Spinner className="min-h-screen bg-page" />;

  return (
    <div className="bg-page min-h-screen text-primary flex flex-col md:flex-row">
      <Sidebar />
      <div className="md:ml-56 flex-1 p-4 md:p-6 pt-16 md:pt-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl md:text-2xl font-bold">My Momentum</h1>
            <p className="text-secondary text-xs md:text-sm mt-1">Track your daily habits and build streaks.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button onClick={openCreateModal}>+ New Habit</Button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 min-w-0">
            {habits.length === 0 ? (
              <div className="text-center mt-20">
                <p className="text-secondary text-lg font-semibold">No habits yet</p>
                <p className="text-muted text-sm mt-2">Click &ldquo;+ New Habit&rdquo; to start tracking</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {habits.map((habit) => (
                  <div key={habit.id} className="bg-card border border-themed rounded-2xl p-4 hover:border-rose-300 dark:hover:border-rose-700 transition group relative">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${categoryColor(habit.category)}`}>{habit.category}</span>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
                        <button onClick={() => openEditModal(habit)} className="text-secondary hover:text-rose-500 text-xs" title="Edit">{'\u{270E}'}</button>
                        <button onClick={() => deleteHabit(habit.id)} className="text-secondary hover:text-red-400 text-xs" title="Delete">{'\u{1F5D1}'}</button>
                      </div>
                    </div>
                    <h3 className="text-primary font-semibold text-sm mb-1">{habit.name}</h3>
                    <p className="text-secondary text-xs mb-3">Goal: {habit.goal}</p>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-orange-400 text-sm">{'\u{1F525}'}</span>
                      <span className="text-primary font-bold text-lg">{habit.streak}</span>
                      <span className="text-secondary text-xs uppercase">Day Streak</span>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-secondary text-xs uppercase">Strength</span>
                      <span className="text-secondary text-xs">{habit.strength}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-1.5 mb-3">
                      <div className="bg-rose-500 h-1.5 rounded-full transition-all" style={{ width: `${habit.strength}%` }} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-secondary text-xs">Keep going!</span>
                      <button onClick={() => handleCheckIn(habit)} className="text-rose-500 text-xs hover:text-rose-400 transition">
                        Check in {'\u2192'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="bg-card border border-themed rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-primary font-semibold">Weekly Consistency</h3>
                  <p className="text-secondary text-xs">Average strength across all habits</p>
                </div>
                <span className="text-rose-500 font-bold text-xl">{weeklyConsistency}%</span>
              </div>
              <div className="flex items-end gap-3 h-32">
                {WEEK_DAYS.map((day, i) => {
                  const height = Math.min(100, weeklyConsistency);
                  return (
                    <div key={day} className="flex-1 flex flex-col items-center gap-2">
                      <div
                        className="w-full rounded-t-lg transition-all"
                        style={{ height: `${height}%`, background: i === 1 ? '#22d3ee' : '#3b82f6', opacity: i > 4 ? 0.5 : 1 }}
                      />
                      <span className="text-secondary text-xs">{day}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="w-full lg:w-64 space-y-4">
            {topPerformer && (
              <div className="bg-rose-900 border border-rose-600 rounded-2xl p-4">
                <p className="text-rose-300 text-xs font-semibold mb-1">Top Performer</p>
                <h3 className="text-white font-bold">{topPerformer.name}</h3>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-rose-300 text-xs">Current Streak</span>
                  <span className="text-white font-bold text-sm">{topPerformer.streak} Days</span>
                </div>
              </div>
            )}
            <div className="bg-card border border-themed rounded-2xl p-4">
              <p className="text-secondary text-xs font-semibold uppercase mb-3">Quick Stats</p>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-secondary text-sm">Total Habits</span>
                  <span className="text-primary font-bold">{habits.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-secondary text-sm">Best Streak</span>
                  <span className="text-primary font-bold">{topPerformer ? topPerformer.streak : 0} days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-secondary text-sm">Avg Strength</span>
                  <span className="text-primary font-bold">{weeklyConsistency}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal open={showModal} onClose={closeModal} title={isEditing ? 'Edit Habit' : 'New Habit'}>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Habit name (e.g. Morning Meditation)"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-page border border-themed rounded-lg px-4 py-3 text-primary placeholder-muted focus:outline-none focus:border-rose-500"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full bg-page border border-themed rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-rose-500"
          >
            {HABIT_CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <select
            value={form.goal}
            onChange={(e) => setForm({ ...form, goal: e.target.value })}
            className="w-full bg-page border border-themed rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-rose-500"
          >
            {HABIT_GOALS.map(g => <option key={g}>{g}</option>)}
          </select>
          <Button onClick={saveHabit} className="w-full">{isEditing ? 'Save Changes' : 'Add Habit'}</Button>
        </div>
      </Modal>
    </div>
  );
}

export default Habits;
