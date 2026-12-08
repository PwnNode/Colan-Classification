import React from 'react';
import { Search, X, BookCheck, ArrowRight } from 'lucide-react';
import { SAMPLE_QUERIES } from '../data/ccData.js';

export default function SearchSection({
  query,
  setQuery,
  onSearch,
  onSelectSample
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (query && query.trim()) {
      onSearch();
    }
  };

  return (
    <div className="space-y-3">
      {/* Search Bar + Search Button Form */}
      <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
        <div className="relative flex-1 flex items-center">
          <div className="absolute left-3.5 pointer-events-none text-slate-400">
            <Search className="w-4 h-4 text-blue-400" />
          </div>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter any book title (e.g. Treatment of tuberculosis in India in 1960)..."
            className="w-full pl-10 pr-9 py-3 bg-slate-900 border border-slate-700/80 rounded-xl text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all shadow-inner"
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2.5 p-1 text-slate-400 hover:text-slate-200 rounded-md hover:bg-slate-800 transition-colors"
              title="Clear text"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Clear Search / Generate Button */}
        <button
          type="submit"
          className="flex items-center gap-1.5 px-4 sm:px-5 py-3 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-blue-600/30 active:scale-95 transition-all whitespace-nowrap"
        >
          <Search className="w-4 h-4" />
          <span>Search</span>
        </button>
      </form>

      {/* Quick Sample Queries */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
          <BookCheck className="w-3.5 h-3.5 text-blue-400" />
          <span>Quick Example Titles (तत्काल उदाहरण):</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1.5 no-scrollbar">
          {SAMPLE_QUERIES.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectSample(sample.title)}
              className="flex-shrink-0 px-3 py-1.5 bg-slate-900 hover:bg-slate-850 active:bg-slate-800 border border-slate-800 hover:border-blue-500/50 rounded-xl text-xs text-slate-300 hover:text-white transition-all text-left group"
            >
              <div className="font-medium group-hover:text-blue-300 transition-colors">
                {sample.title}
              </div>
              <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                CC: <span className="text-emerald-400 font-bold">{sample.expected}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
