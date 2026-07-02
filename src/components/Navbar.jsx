function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-page border-b border-themed">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-mauve-500 rounded-lg flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </div>
        <span className="text-primary font-bold text-xl">Life Hub</span>
      </div>
      <div className="hidden md:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
        <a href="#features" className="text-secondary hover:text-primary transition">Features</a>
        <a href="#process" className="text-secondary hover:text-primary transition">Process</a>
        <a href="#pricing" className="text-secondary hover:text-primary transition">Pricing</a>
      </div>
      <div className="flex items-center gap-4">
        <a href="/login" className="text-primary hover:text-rose-500 transition">Login</a>
        <a href="/register" className="bg-gradient-to-r from-rose-500 to-mauve-500 hover:from-rose-600 hover:to-mauve-600 text-white px-4 py-2 rounded-lg transition">Get Started</a>
      </div>
    </nav>
  );
}

export default Navbar;
