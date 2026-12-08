import React, { useState } from 'react';
import { MAIN_CLASSES, SPACE_ISOLATES, TIME_EPOCHS, COMMON_ISOLATES } from '../data/ccData.js';
import { Search, Layers, Globe, Clock, Bookmark, ArrowLeft } from 'lucide-react';

export default function SchedulesViewer({ onSelectClass, onBack }) {
  const [activeTab, setActiveTab] = useState('main'); // 'main', 'space', 'time', 'common'
  const [searchQuery, setSearchQuery] = useState('');

  const filterText = searchQuery.toLowerCase();

  return (
    <div className="space-y-4 max-w-4xl mx-auto pb-20 select-none">
      {/* Top Emerald Header */}
      <div className="flex items-center justify-between px-4 pt-3 pb-2.5 bg-gradient-to-r from-[#044F35] to-[#0D7351] text-white rounded-b-2xl shadow-sm">
        <div className="flex items-center gap-2">
          {onBack && (
            <button
              onClick={onBack}
              className="p-1.5 rounded-full hover:bg-white/10 text-white transition-colors"
              title="Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <h1 className="text-base font-bold tracking-tight">
            CC Schedules Browser
          </h1>
        </div>
      </div>

      <div className="px-4 space-y-4">
        {/* Search & Sub-tabs */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-emerald-100 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-emerald-600 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter current schedule..."
              className="w-full pl-9 pr-3 py-2 bg-emerald-50/50 border border-emerald-100 rounded-full text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          {/* Schedule Sub-tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
            <button
              onClick={() => setActiveTab('main')}
              className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
                activeTab === 'main'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              Main Classes (35+)
            </button>
            <button
              onClick={() => setActiveTab('space')}
              className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
                activeTab === 'space'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              Space Isolates [S]
            </button>
            <button
              onClick={() => setActiveTab('time')}
              className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
                activeTab === 'time'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              Time Isolates [T]
            </button>
            <button
              onClick={() => setActiveTab('common')}
              className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
                activeTab === 'common'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              Common Isolates (CI)
            </button>
          </div>
        </div>

        {/* Tab 1: Main Classes */}
        {activeTab === 'main' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MAIN_CLASSES.filter(
              (mc) =>
                mc.name.toLowerCase().includes(filterText) ||
                mc.code.toLowerCase().includes(filterText) ||
                mc.category.toLowerCase().includes(filterText)
            ).map((mc) => (
              <div
                key={mc.code}
                onClick={() => onSelectClass && onSelectClass(mc)}
                className="bg-white rounded-2xl p-4 shadow-sm border border-emerald-100 hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-mono font-extrabold text-sm flex items-center justify-center shadow-sm">
                      {mc.code}
                    </span>
                    <span className="text-xs font-bold text-slate-800 group-hover:text-emerald-800 transition-colors">
                      {mc.name}
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    {mc.category}
                  </span>
                </div>
                <div className="font-mono text-[11px] text-emerald-900 bg-emerald-50/70 p-2 rounded-xl border border-emerald-100 truncate">
                  {mc.formula}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Space Isolates */}
        {activeTab === 'space' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {SPACE_ISOLATES.filter(
              (s) =>
                s.name.toLowerCase().includes(filterText) ||
                s.code.toLowerCase().includes(filterText)
            ).map((space) => (
              <div
                key={space.code}
                className="bg-white rounded-2xl p-3 shadow-sm border border-emerald-100 flex items-center justify-between gap-2"
              >
                <span className="text-xs font-semibold text-slate-800 truncate">
                  {space.name}
                </span>
                <span className="font-mono font-extrabold text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200">
                  .{space.code}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Time Isolates */}
        {activeTab === 'time' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {TIME_EPOCHS.filter(
              (t) =>
                t.range.toLowerCase().includes(filterText) ||
                t.letter.toLowerCase().includes(filterText) ||
                t.label.toLowerCase().includes(filterText)
            ).map((t) => (
              <div
                key={t.letter}
                className="bg-white rounded-2xl p-3.5 shadow-sm border border-emerald-100 flex items-center justify-between"
              >
                <div>
                  <div className="text-xs font-bold text-slate-800">
                    {t.range}
                  </div>
                  <div className="text-[11px] text-slate-500">{t.label}</div>
                </div>
                <span className="w-8 h-8 rounded-xl bg-purple-600 text-white font-mono font-bold text-xs flex items-center justify-center">
                  '{t.letter}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Common Isolates */}
        {activeTab === 'common' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {COMMON_ISOLATES.filter(
              (ci) =>
                ci.name.toLowerCase().includes(filterText) ||
                ci.code.toLowerCase().includes(filterText) ||
                ci.type.toLowerCase().includes(filterText)
            ).map((ci) => (
              <div
                key={ci.code + ci.name}
                className="bg-white rounded-2xl p-3.5 shadow-sm border border-emerald-100 flex items-center justify-between"
              >
                <div>
                  <div className="text-xs font-bold text-slate-800">{ci.name}</div>
                  <div className="text-[10px] text-emerald-700 font-semibold uppercase">
                    {ci.type}
                  </div>
                </div>
                <span className="font-mono font-bold text-xs bg-emerald-50 text-emerald-800 px-2 py-1 rounded-lg border border-emerald-200">
                  {ci.code}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
