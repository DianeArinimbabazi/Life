import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="bg-page min-h-screen text-primary flex flex-col items-center justify-center px-4">
      <h1 className="text-8xl font-bold text-rose-500 mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page not found</h2>
      <p className="text-secondary text-sm mb-8">The page you are looking for does not exist or has been moved.</p>
      <div className="flex gap-4">
        <Link to="/" className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-lg font-semibold transition">Go Home</Link>
        <Link to="/dashboard" className="border border-themed text-primary px-6 py-3 rounded-lg font-semibold hover:border-rose-300 dark:hover:border-rose-700 transition">Dashboard</Link>
      </div>
    </div>
  );
}

export default NotFound;
