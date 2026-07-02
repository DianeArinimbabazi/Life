import { Link } from 'react-router-dom';

function Privacy() {
  return (
    <div className="bg-page min-h-screen p-8">
      <div className="max-w-3xl mx-auto">
        <Link to="/register" className="text-rose-500 hover:text-rose-600 dark:text-rose-400 text-sm">&larr; Back to Register</Link>
        <h1 className="text-3xl font-bold mt-6 mb-4 text-primary">Privacy Policy</h1>
        <p className="text-secondary text-sm mb-6">Last updated: June 2025</p>
        <div className="space-y-4 text-secondary text-sm leading-relaxed">
          <p>Life Hub takes your privacy seriously. This policy describes how we collect, use, and protect your information.</p>
          <h2 className="text-primary font-semibold text-base">1. Information We Collect</h2>
          <p>We collect your email address, name, and the content you create (tasks, habits, journal entries) to provide our service.</p>
          <h2 className="text-primary font-semibold text-base">2. How We Use Information</h2>
          <p>We use your information solely to operate and improve the Life Hub platform. We do not sell your data to advertisers.</p>
          <h2 className="text-primary font-semibold text-base">3. Data Security</h2>
          <p>We implement industry-standard encryption and security measures to protect your data in transit and at rest.</p>
          <h2 className="text-primary font-semibold text-base">4. Your Rights</h2>
          <p>You may request a copy of your data or deletion of your account at any time by contacting support or using the Settings page.</p>
        </div>
      </div>
    </div>
  );
}

export default Privacy;
