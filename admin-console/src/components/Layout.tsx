import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Database, Settings, Activity, ShieldAlert, FileText } from 'lucide-react';
import { useSocket } from '../context/SocketContext';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { isConnected } = useSocket();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Activity },
    { path: '/brands', label: 'Brands & Molecules', icon: Database },
    { path: '/competitors', label: 'Competitors', icon: ShieldAlert },
    { path: '/dosing', label: 'Dosing', icon: FileText },
  ];

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-4 border-b border-slate-800">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Admin Console
          </h1>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 hover:bg-slate-800 transition-colors ${
                    location.pathname === item.path ? 'bg-blue-600 border-l-4 border-blue-400' : ''
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-slate-800 text-sm flex items-center justify-between">
          <span>Live Sync</span>
          <div className="flex items-center gap-2">
            <span className="text-xs">{isConnected ? 'Connected' : 'Offline'}</span>
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm z-10 px-6 py-4">
          <h2 className="text-xl font-semibold text-gray-800">
            {navItems.find((i) => i.path === location.pathname)?.label || 'Overview'}
          </h2>
        </header>
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          {children}
        </div>
      </main>
    </div>
  );
};
