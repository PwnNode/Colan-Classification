import React from 'react';
import { Home, Bookmark, History } from 'lucide-react';

export default function BottomNavBar({ activeScreen, onNavigate }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'saved', label: 'Saved', icon: Bookmark },
    { id: 'history', label: 'History', icon: History }
  ];

  return (
    <div className="fixed bottom-4 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
      <nav
        className="pointer-events-auto rounded-full border-2 border-emerald-300/80 px-6 py-2.5 flex items-center justify-between gap-6 transition-all shadow-[0_16px_36px_rgba(2,44,28,0.28),0_6px_16px_rgba(2,44,28,0.15)] bg-white ring-4 ring-white/60"
        style={{
          backgroundColor: '#FFFFFF',
          opacity: 1
        }}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center btn-smooth transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-[#034d31] via-[#055a3a] to-[#0a6643] text-white px-5 py-2 rounded-2xl shadow-md shadow-emerald-950/30 border-t border-emerald-300/30'
                  : 'text-slate-700 hover:text-emerald-900 active:text-emerald-700 px-4 py-1.5'
              }`}
            >
              <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'text-white' : 'text-slate-700'}`} />
              <span className={`text-[11px] font-bold tracking-tight ${isActive ? 'text-white' : 'text-slate-700'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
