import { Link } from 'react-router-dom';

function Terms() {
  return (
    <div className="bg-page min-h-screen p-8">
      <div className="max-w-3xl mx-auto">
        <Link to="/register" className="text-rose-500 hover:text-rose-600 dark:text-rose-400 text-sm">&larr; Back to Register</Link>
        <h1 className="text-3xl font-bold mt-6 mb-4 text-primary">Terms of Service</h1>
        <p className="text-secondary text-sm mb-6">Last updated: June 2025</p>
        <div className="space-y-4 text-secondary text-sm leading-relaxed">
          <p>By using Life Hub, you agree to these terms. Life Hub provides a personal productivity platform for managing tasks, habits, and journal entries.</p>
          <h2 className="text-primary font-semibold text-base">1. Account</h2>
          <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.</p>
          <h2 className="text-primary font-semibold text-base">2. Data</h2>
          <p>Your data belongs to you. Life Hub does not share your personal data with third parties without your explicit consent.</p>
          <h2 className="text-primary font-semibold text-base">3. Usage</h2>
          <p>You agree not to misuse the service for any unlawful purpose. We reserve the right to suspend accounts that violate these terms.</p>
          <h2 className="text-primary font-semibold text-base">4. Changes</h2>
          <p>We may update these terms from time to time. Continued use after changes constitutes acceptance of the new terms.</p>
        </div>
      </div>
    </div>
  );
}

export default Terms;
