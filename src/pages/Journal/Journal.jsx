import { useState } from 'react';
import toast from 'react-hot-toast';
import Sidebar from '../../components/Sidebar';
import { useJournal } from '../../hooks/useJournal';
import { JOURNAL_TAGS, MOODS } from '../../constants';
import { tagColor, formatDate, moodEmoji } from '../../utils/formatters';
import { Spinner } from '../../components/shared/Spinner';
import { Button } from '../../components/shared/Button';

function Journal() {
  const { entries, loading, create, update, remove } = useJournal();
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [writing, setWriting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', tag: 'Focus', mood: 6 });

  const filtered = entries.filter(e =>
    e.title.toLowerCase().includes(search.toLowerCase()) ||
    e.content.toLowerCase().includes(search.toLowerCase())
  );

  const saveEntry = async () => {
    if (!form.title || !form.content) return;
    try {
      if (isEditing && selected?.id) {
        await update(selected.id, { title: form.title, content: form.content, tag: form.tag, mood_score: form.mood });
        setSelected({ ...selected, title: form.title, content: form.content, tag: form.tag, mood_score: form.mood });
        toast.success('Entry updated');
      } else {
        const created = await create({ title: form.title, content: form.content, tag: form.tag, mood_score: form.mood });
        setSelected(created);
        toast.success('Reflection saved');
      }
      resetForm();
    } catch {
      toast.error('Failed to save entry');
    }
  };

  const deleteEntry = async (id) => {
    if (!window.confirm('Are you sure you want to delete this entry? This cannot be undone.')) return;
    try {
      await remove(id);
      setSelected(null);
      toast.success('Entry deleted');
    } catch {
      toast.error('Failed to delete entry');
    }
  };

  const startEditing = () => {
    setForm({ title: selected.title, content: selected.content, tag: selected.tag, mood: selected.mood_score || 6 });
    setIsEditing(true);
    setWriting(true);
  };

  const startNewEntry = () => {
    resetForm();
    setWriting(true);
    setIsEditing(false);
    setSelected(null);
  };

  const resetForm = () => {
    setWriting(false);
    setIsEditing(false);
    setForm({ title: '', content: '', tag: 'Focus', mood: 6 });
  };

  if (loading) return <Spinner className="min-h-screen bg-page" />;

  return (
    <div className="bg-page min-h-screen text-primary flex flex-col md:flex-row">
      <Sidebar />
      <div className="md:ml-56 flex-1 flex flex-col lg:flex-row min-h-screen">
        <div className="w-full lg:w-72 border-r border-themed p-4 flex flex-col pt-16 md:pt-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold">Journal</h1>
            <Button onClick={startNewEntry}>+ New Entry</Button>
          </div>

          <div className="bg-card border border-themed rounded-lg px-3 py-2 mb-4">
            <input
              type="text"
              placeholder="Search entries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-primary text-sm w-full focus:outline-none placeholder-muted"
            />
          </div>

          {filtered.length === 0 ? (
            <p className="text-muted text-sm text-center mt-8">No entries yet</p>
          ) : (
            <div className="space-y-2 overflow-y-auto flex-1">
              {filtered.map((entry) => (
                <div
                  key={entry.id}
                  onClick={() => { setSelected(entry); setWriting(false); setIsEditing(false); }}
                  className={`p-3 rounded-xl border cursor-pointer transition ${selected?.id === entry.id && !writing ? 'border-rose-500 bg-card' : 'border-themed bg-card hover:border-rose-300 dark:hover:border-rose-700'}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-secondary text-[10px]">{formatDate(entry.created_at)}</span>
                    <span className="text-sm">{moodEmoji(entry.mood_score)}</span>
                  </div>
                  <h3 className="text-primary text-sm font-semibold mb-1">{entry.title}</h3>
                  <p className="text-secondary text-xs line-clamp-2">{entry.content?.slice(0, 80)}...</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 p-4 md:p-8 border-t lg:border-t-0 border-themed overflow-y-auto">
          {writing ? (
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold mb-6">{isEditing ? 'Edit Entry' : 'New Journal Entry'}</h2>
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1">
                    <label className="text-secondary text-sm mb-1 block">Title</label>
                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="Entry title..."
                      className="w-full bg-card border border-themed rounded-lg px-4 py-3 text-primary placeholder-muted focus:outline-none focus:border-rose-500 transition"
                    />
                  </div>
                  <div>
                    <label className="text-secondary text-sm mb-1 block">Tag</label>
                    <select
                      value={form.tag}
                      onChange={(e) => setForm({ ...form, tag: e.target.value })}
                      className="bg-card border border-themed rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-rose-500 transition"
                    >
                      {JOURNAL_TAGS.map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-secondary text-sm mb-3 block">How are you feeling today?</label>
                  <div className="flex gap-2">
                    {MOODS.map((m) => (
                      <button
                        key={m.score}
                        onClick={() => setForm({ ...form, mood: m.score })}
                        className={`flex-1 flex flex-col items-center gap-1 p-3 rounded-xl border transition ${form.mood === m.score ? 'bg-rose-500 border-rose-500' : 'bg-card border-themed hover:border-rose-300 dark:hover:border-rose-700'}`}
                      >
                        <span className="text-2xl">{m.emoji}</span>
                        <span className="text-[10px] text-secondary">{m.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-secondary text-sm mb-1 block">Content</label>
                  <textarea
                    value={form.content}
                    onChange={(e) => setForm({ ...form, content: e.target.value })}
                    placeholder="Write your thoughts..."
                    rows={10}
                    className="w-full bg-card border border-themed rounded-lg px-4 py-3 text-primary placeholder-muted focus:outline-none focus:border-rose-500 transition resize-none"
                  />
                </div>

                <div className="flex gap-3">
                  <Button onClick={saveEntry}>{isEditing ? 'Save Changes' : 'Save Entry'}</Button>
                  <Button variant="secondary" onClick={resetForm}>Cancel</Button>
                </div>
              </div>
            </div>
          ) : selected ? (
            <div className="max-w-2xl">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-secondary text-sm">{formatDate(selected.created_at)}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${tagColor(selected.tag)}`}>{selected.tag}</span>
                  {selected.mood_score && <span className="text-lg">{moodEmoji(selected.mood_score)}</span>}
                </div>
                <div className="flex gap-3">
                  <button onClick={startEditing} className="text-secondary hover:text-rose-500 text-sm flex items-center gap-1 transition">
                    {'\u{270E}'} Edit
                  </button>
                  <button onClick={() => deleteEntry(selected.id)} className="text-secondary hover:text-red-400 text-sm flex items-center gap-1 transition">
                    {'\u{1F5D1}'} Delete
                  </button>
                </div>
              </div>
              <h2 className="text-3xl font-bold mb-6">{selected.title}</h2>
              <p className="text-secondary leading-relaxed text-base whitespace-pre-wrap">{selected.content}</p>
              <div className="mt-8">
                <Button variant="secondary" onClick={startNewEntry}>+ New Entry</Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p className="text-secondary text-lg font-semibold">Your journal awaits</p>
              <p className="text-muted text-sm mt-2">Select an entry or create a new one</p>
              <div className="mt-6">
                <Button onClick={() => setWriting(true)}>+ Write First Entry</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Journal;
