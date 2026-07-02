function Footer() {
  const linkClass = 'text-secondary hover:text-primary transition cursor-pointer';

  return (
    <footer className="border-t border-themed py-16 px-8 bg-page">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center text-white">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <span className="text-primary font-bold text-xl">Life Hub</span>
          </div>
          <p className="text-secondary text-sm">The modern productivity platform for those who demand more from their time and potential.</p>
          <div className="flex gap-4 mt-4 text-secondary">
            <span className={linkClass}>Twitter</span>
            <span className={linkClass}>GitHub</span>
            <span className={linkClass}>LinkedIn</span>
          </div>
        </div>
        {[
          { title: 'Product', links: ['Features', 'Integrations', 'Habit Loops', 'Changelog'] },
          { title: 'Resources', links: ['Documentation', 'Productivity Blog', 'Community', 'Help Center'] },
          { title: 'Company', links: ['About Us', 'Privacy Policy', 'Terms of Service', 'Security'] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="text-primary font-semibold mb-4">{col.title}</h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link}><span className={linkClass + ' text-sm'}>{link}</span></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-7xl mx-auto border-t border-themed mt-12 pt-8 flex flex-col md:flex-row justify-between text-secondary text-sm">
        <p>&copy; {new Date().getFullYear()} Life Hub Inc. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span className={linkClass}>Support</span>
          <span className={linkClass}>System Status</span>
          <span className={linkClass}>Cookies</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
