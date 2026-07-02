export function Input({ label, error, className = '', ...props }) {
  return (
    <div>
      {label && <label className="text-sm text-secondary mb-1 block">{label}</label>}
      <input
        className={`w-full bg-[var(--input-bg)] border ${error ? 'border-rose-500' : 'border-[var(--input-border)]'} rounded-lg px-4 py-3 text-primary placeholder-muted focus:outline-none focus:border-[var(--input-focus)] focus:ring-1 focus:ring-[var(--input-focus)] transition ${className}`}
        {...props}
      />
      {error && <p className="text-rose-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

export function Select({ label, options, error, className = '', ...props }) {
  return (
    <div>
      {label && <label className="text-sm text-secondary mb-1 block">{label}</label>}
      <select
        className={`w-full bg-[var(--input-bg)] border ${error ? 'border-rose-500' : 'border-[var(--input-border)]'} rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-[var(--input-focus)] focus:ring-1 focus:ring-[var(--input-focus)] transition ${className}`}
        {...props}
      >
        {options.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
      {error && <p className="text-rose-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

export function Textarea({ label, error, className = '', ...props }) {
  return (
    <div>
      {label && <label className="text-sm text-secondary mb-1 block">{label}</label>}
      <textarea
        className={`w-full bg-[var(--input-bg)] border ${error ? 'border-rose-500' : 'border-[var(--input-border)]'} rounded-lg px-4 py-3 text-primary placeholder-muted focus:outline-none focus:border-[var(--input-focus)] focus:ring-1 focus:ring-[var(--input-focus)] transition resize-none ${className}`}
        {...props}
      />
      {error && <p className="text-rose-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
