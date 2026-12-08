import React from 'react';
import { Sparkles, BookOpen, Layers, Calculator, FileText } from 'lucide-react';

export default function Header({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'generator', label: 'Generator', icon: Sparkles },
    { id: 'chapters', label: 'Chapters (200+ Pgs)', icon: BookOpen },
    { id: 'schedules', label: 'Schedules', icon: Layers },
    { id: 'booknumber', label: 'Book Number', icon: Calculator },
    { id: 'research', label: 'Research Paper', icon: FileText }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 shadow-md">
      <div className="max-w-5xl mx-auto px-4 pt-3 pb-2.5">
        {/* Strictly required title */}
        <div className="flex items-center justify-between">
          <h1 className="text-base sm:text-lg font-bold text-slate-100 tracking-tight flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-blue-500/20"></span>
            Colon Classification Modern Number Generate
          </h1>
        </div>

        {/* Professional Library Software Nav Tabs */}
        <nav className="flex items-center gap-1.5 mt-2.5 overflow-x-auto pb-0.5 no-scrollbar text-xs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                    : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
