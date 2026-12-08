import React, { useState } from 'react';
import { X, Search, Sparkles } from 'lucide-react';
import { MAIN_CLASSES } from '../data/ccData.js';

export default function MainClassesModal({ onClose, onSelectClass }) {
  const [filter, setFilter] = useState('');

  const filtered = MAIN_CLASSES.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase()) ||
    c.code.toLowerCase().includes(filter.toLowerCase()) ||
    c.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900 sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Colon Classification Main Classes</h2>
              <p className="text-xs text-slate-400">Complete Universe of Subjects (Part 2, Chap 1)</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Input */}
        <div className="p-4 border-b border-slate-800/80 bg-slate-950/40">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500 pointer-events-none" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search main class (e.g. Medicine, Mathematics, Δ, History)..."
              className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* List of Classes */}
        <div className="p-4 overflow-y-auto space-y-2">
          {filtered.map((item) => (
            <div
              key={item.code}
              onClick={() => onSelectClass(item)}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 hover:border-indigo-500/50 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 font-bold font-mono text-base flex items-center justify-center">
                  {item.code}
                </span>
                <div>
                  <div className="text-sm font-semibold text-white">{item.name}</div>
                  <div className="text-[11px] text-slate-400">{item.category}</div>
                </div>
              </div>

              <div className="text-right">
                <code className="text-xs text-emerald-400 bg-slate-900/80 px-2 py-1 rounded font-mono border border-slate-700/60">
                  {item.formula}
                </code>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-8 text-xs text-slate-500">
              No class found matching "{filter}"
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between text-xs text-slate-500">
          <span>Total {MAIN_CLASSES.length} Main Classes in CC 6th Ed</span>
          <button
            onClick={onClose}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
