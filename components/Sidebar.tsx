
import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const navItems = [
    { label: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
    { label: 'My Projects', icon: 'folder', path: '/projects' },
    { label: 'Batch Process', icon: 'dynamic_feed', path: '/workspace' },
    { label: 'Templates', icon: 'extension', path: '/templates' },
  ];

  const bottomItems = [
    { label: 'API Keys', icon: 'vpn_key', path: '/api-keys' },
    { label: 'Settings', icon: 'settings', path: '/settings' },
  ];

  return (
    <aside className="w-64 flex-shrink-0 bg-white dark:bg-surface-dark border-r border-slate-200 dark:border-border-dark flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
          <span className="material-icons text-white text-xl">layers</span>
        </div>
        <span className="text-xl font-bold tracking-tight">VectorAI</span>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors font-medium ${
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'
              }`
            }
          >
            <span className="material-icons text-sm">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}

        <div className="pt-4 mt-4 border-t border-slate-200 dark:border-border-dark">
          {bottomItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 ${
                  isActive ? 'bg-slate-100 dark:bg-white/5 text-primary' : ''
                }`
              }
            >
              <span className="material-icons text-sm">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="p-4 mt-auto">
        <div className="p-4 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-border-dark">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider opacity-60">Usage</span>
            <span className="text-xs font-bold text-primary">74%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div className="w-[74%] h-full bg-primary transition-all duration-500"></div>
          </div>
          <p className="mt-2 text-[10px] leading-tight opacity-50">742 / 1,000 OCR Credits used this month.</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
