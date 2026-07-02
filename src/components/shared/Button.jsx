export function Button({ children, variant = 'primary', loading, disabled, className = '', ...props }) {
  const base = 'px-4 py-2 rounded-lg text-sm font-semibold transition disabled:opacity-50';
  const variants = {
    primary: 'bg-gradient-to-r from-rose-500 to-mauve-500 hover:from-rose-600 hover:to-mauve-600 text-white shadow-md shadow-rose-200 dark:shadow-rose-900/30',
    secondary: 'border border-themed text-secondary hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400',
    danger: 'border border-rose-900 text-rose-400 hover:bg-rose-900 hover:text-rose-100',
    ghost: 'text-secondary hover:text-primary',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? 'Loading...' : children}
    </button>
  );
}
