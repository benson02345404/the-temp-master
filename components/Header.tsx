
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="h-16 flex-shrink-0 flex items-center justify-between px-8 bg-white/50 dark:bg-background-dark/50 backdrop-blur-md sticky top-0 z-10 border-b border-slate-200 dark:border-border-dark">
      <div className="relative w-96">
        <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
        <input
          className="w-full pl-10 pr-4 py-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          placeholder="Search projects..."
          type="text"
        />
      </div>

      <div className="flex items-center gap-4">
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-white/5 relative">
          <span className="material-icons text-slate-600 dark:text-slate-400">notifications_none</span>
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-background-dark"></span>
        </button>
        <div className="h-8 w-[1px] bg-slate-200 dark:bg-border-dark mx-2"></div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold">Alex Rivera</p>
            <p className="text-xs opacity-50">Pro Account</p>
          </div>
          <img
            alt="User Profile"
            className="w-10 h-10 rounded-full border border-slate-200 dark:border-border-dark"
            src="https://picsum.photos/seed/alex/40/40"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
