export function Spinner({ className = '' }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="w-8 h-8 border-4 border-rose-400 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}
