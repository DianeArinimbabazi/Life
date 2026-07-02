import { useState } from 'react';
import toast from 'react-hot-toast';
import Sidebar from '../../components/Sidebar';
import { useTasks } from '../../hooks/useTasks';
import { TaskRow } from '../../components/TaskRow';
import { TASK_PRIORITIES, TASK_GROUPS } from '../../constants';
import { priorityColor } from '../../utils/formatters';
import { Spinner } from '../../components/shared/Spinner';
import { Modal } from '../../components/shared/Modal';
import { Button } from '../../components/shared/Button';

const emptyTask = { title: '', description: '', priority: 'Medium', tag: '', due_date: '', group_name: 'today' };

function Tasks() {
  const { tasks, loading, create, toggle, update, remove } = useTasks();
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(emptyTask);

  const filtered = tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));
  const today = filtered.filter(t => t.group_name === 'today' && !t.done);
  const upcoming = filtered.filter(t => t.group_name === 'upcoming' && !t.done);
  const completed = filtered.filter(t => t.done);

  const saveTask = async () => {
    if (!form.title) return;
    try {
      if (isEditing && form.id) {
        await update(form.id, { title: form.title, description: form.description, priority: form.priority, tag: form.tag, due_date: form.due_date, group_name: form.group_name });
        toast.success('Task updated');
      } else {
        await create(form);
        toast.success('Task created');
      }
      closeModal();
    } catch {
      toast.error('Failed to save task');
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await remove(id);
      setSelected(null);
      toast.success('Task deleted');
    } catch {
      toast.error('Failed to delete task');
    }
  };

  const openEditModal = (task) => {
    setForm(task);
    setIsEditing(true);
    setShowModal(true);
  };

  const openCreateModal = () => {
    setForm(emptyTask);
    setIsEditing(false);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setForm(emptyTask);
  };

  const toggleDone = async (task) => {
    await toggle(task.id, !task.done);
  };

  if (loading) return <Spinner className="min-h-screen bg-page" />;

  return (
    <div className="bg-page min-h-screen text-primary flex flex-col md:flex-row">
      <Sidebar />
      <div className="md:ml-56 flex-1 flex flex-col lg:flex-row">
        <div className="flex-1 p-4 md:p-6 border-r border-themed pt-16 md:pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h1 className="text-xl md:text-2xl font-bold">All Tasks</h1>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 border border-themed text-secondary px-3 py-1.5 rounded-lg text-xs md:text-sm hover:border-rose-300 dark:hover:border-rose-700 transition">Filters</button>
              <Button onClick={openCreateModal}>+ New Task</Button>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 bg-card border border-themed rounded-lg px-4 py-2">
              <input
                type="text"
                placeholder="Search your tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent text-primary text-sm w-full focus:outline-none placeholder-muted"
              />
            </div>
          </div>

          {tasks.length === 0 ? (
            <div className="text-center mt-20">
              <p className="text-secondary text-lg font-semibold">No tasks yet</p>
              <p className="text-muted text-sm mt-2">Click &ldquo;+ New Task&rdquo; to add your first task</p>
            </div>
          ) : (
            <>
              {today.length > 0 && (
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-secondary text-sm font-semibold uppercase">Today</span>
                    <span className="bg-elevated text-secondary text-xs px-2 py-0.5 rounded-full">{today.length}</span>
                  </div>
                  <div className="space-y-2">{today.map(t => <TaskRow key={t.id} task={t} onSelect={setSelected} onToggle={toggleDone} selected={selected} />)}</div>
                </div>
              )}
              {upcoming.length > 0 && (
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-secondary text-sm font-semibold uppercase">Upcoming</span>
                    <span className="bg-elevated text-secondary text-xs px-2 py-0.5 rounded-full">{upcoming.length}</span>
                  </div>
                  <div className="space-y-2">{upcoming.map(t => <TaskRow key={t.id} task={t} onSelect={setSelected} onToggle={toggleDone} selected={selected} />)}</div>
                </div>
              )}
              {completed.length > 0 && (
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-secondary text-sm font-semibold uppercase">Completed</span>
                    <span className="bg-elevated text-secondary text-xs px-2 py-0.5 rounded-full">{completed.length}</span>
                  </div>
                  <div className="space-y-2">{completed.map(t => <TaskRow key={t.id} task={t} onSelect={setSelected} onToggle={toggleDone} selected={selected} />)}</div>
                </div>
              )}
            </>
          )}
        </div>

        {selected && (
          <div className="w-full lg:w-80 p-6 flex flex-col border-t lg:border-t-0 border-themed">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-secondary uppercase">Task Preview</h2>
              <button onClick={() => setSelected(null)} className="text-secondary hover:text-primary text-lg leading-none">&times;</button>
            </div>
            <div className="flex-1">
              <span className={`text-xs px-2 py-1 rounded-full ${priorityColor(selected.priority)}`}>{selected.tag || 'General'}</span>
              <h2 className="text-xl font-bold mt-3 mb-1">{selected.title}</h2>
              <div className="grid grid-cols-2 gap-4 my-4">
                <div className="bg-card rounded-lg p-3">
                  <p className="text-secondary text-xs mb-1">DUE DATE</p>
                  <p className="text-primary text-sm font-medium">{selected.due_date || 'No date'}</p>
                </div>
                <div className="bg-card rounded-lg p-3">
                  <p className="text-secondary text-xs mb-1">PRIORITY</p>
                  <p className={`text-sm font-medium ${selected.priority === 'High' ? 'text-red-400' : selected.priority === 'Medium' ? 'text-yellow-400' : 'text-secondary'}`}>{selected.priority}</p>
                </div>
              </div>
              {selected.description && (
                <div>
                  <p className="text-secondary text-xs mb-2 uppercase">Description</p>
                  <p className="text-secondary text-sm">{selected.description}</p>
                </div>
              )}
            </div>
            <div className="flex gap-3 pt-6 border-t border-themed mt-6">
              <Button variant="secondary" onClick={() => openEditModal(selected)} className="flex-1">Edit</Button>
              <Button variant="danger" onClick={() => deleteTask(selected.id)} className="flex-1">Delete</Button>
            </div>
          </div>
        )}
      </div>

      <Modal open={showModal} onClose={closeModal} title={isEditing ? 'Edit Task' : 'New Task'}>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Task title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full bg-page border border-themed rounded-lg px-4 py-3 text-primary placeholder-muted focus:outline-none focus:border-rose-500"
          />
          <textarea
            placeholder="Description (optional)"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
            className="w-full bg-page border border-themed rounded-lg px-4 py-3 text-primary placeholder-muted focus:outline-none focus:border-rose-500 resize-none"
          />
          <div className="grid grid-cols-2 gap-3">
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
              className="bg-page border border-themed rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-rose-500"
            >
              {TASK_PRIORITIES.map(p => <option key={p}>{p}</option>)}
            </select>
            <select
              value={form.group_name}
              onChange={(e) => setForm({ ...form, group_name: e.target.value })}
              className="bg-page border border-themed rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-rose-500"
            >
              {TASK_GROUPS.map(g => <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>)}
            </select>
          </div>
          <input
            type="text"
            placeholder="Tag (e.g. Work, Personal)"
            value={form.tag}
            onChange={(e) => setForm({ ...form, tag: e.target.value })}
            className="w-full bg-page border border-themed rounded-lg px-4 py-3 text-primary placeholder-muted focus:outline-none focus:border-rose-500"
          />
          <input
            type="text"
            placeholder="Due date (e.g. Today, 5:00 PM)"
            value={form.due_date}
            onChange={(e) => setForm({ ...form, due_date: e.target.value })}
            className="w-full bg-page border border-themed rounded-lg px-4 py-3 text-primary placeholder-muted focus:outline-none focus:border-rose-500"
          />
          <Button onClick={saveTask} className="w-full">{isEditing ? 'Save Changes' : 'Add Task'}</Button>
        </div>
      </Modal>
    </div>
  );
}

export default Tasks;
