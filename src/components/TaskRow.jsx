import { priorityColor } from '../utils/formatters';

export function TaskRow({ task, selected, onSelect, onToggle }) {
  return (
    <div
      onClick={() => onSelect(task)}
      className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition ${selected?.id === task.id ? 'border-rose-500 bg-card' : 'border-themed bg-card hover:border-rose-300 dark:hover:border-rose-700'}`}
    >
      <div
        onClick={(e) => { e.stopPropagation(); onToggle(task); }}
        className={`w-5 h-5 rounded border-2 flex items-center justify-center text-xs flex-shrink-0 cursor-pointer ${task.done ? 'bg-rose-500 border-rose-500 text-white' : 'border-gray-600'}`}
      >
        {task.done && '\u{2713}'}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate ${task.done ? 'line-through text-secondary' : 'text-primary'}`}>{task.title}</p>
        <p className="text-secondary text-xs mt-0.5">{task.due_date}{task.tag ? ` \u2022 ${task.tag}` : ''}</p>
      </div>
      <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${priorityColor(task.priority)}`}>{task.priority}</span>
    </div>
  );
}
