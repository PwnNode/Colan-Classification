import React, { useState } from 'react';
import { ArrowLeft, Search, Bookmark, Trash2, Copy, Check, MoreVertical } from 'lucide-react';
import booksPlantImg from '../assets/books_plant_widget.png';
import bgMain from '../assets/bg_main.png';

export default function SavedScreen({
  savedItems,
  onBack,
  onSelectItem,
  onRemoveSaved
}) {
  const [filter, setFilter] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [activeMenuId, setActiveMenuId] = useState(null);

  const filtered = (savedItems || []).filter(
    (item) =>
      item.title?.toLowerCase().includes(filter.toLowerCase()) ||
      item.classNumber?.toLowerCase().includes(filter.toLowerCase())
  );

  const handleCopy = (e, item) => {
    e.stopPropagation();
    navigator.clipboard.writeText(item.classNumber);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
    setActiveMenuId(null);
  };

  return (
    <div
      className="relative min-h-screen flex flex-col justify-between pb-28 select-none bg-no-repeat bg-cover bg-center overflow-x-hidden"
      style={{
        backgroundImage: `url(${bgMain})`,
        backgroundSize: '100% 100%'
      }}
    >
      <div>
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-2 text-white">
          <button
            onClick={onBack}
            className="p-1.5 rounded-full hover:bg-white/10 active:scale-95 transition-all text-white"
            title="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <h1 className="text-base font-bold tracking-tight text-white font-serif">
            Saved
          </h1>

          <div className="w-7"></div>
        </div>

        <div className="px-5 space-y-3.5 pt-2">
          {/* Search in Saved Bar */}
          <div className="relative bg-white rounded-full shadow-[0_8px_20px_-3px_rgba(0,35,18,0.08)] border border-emerald-100/90 px-4 py-2.5 flex items-center gap-2">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search in saved..."
              className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 outline-none font-medium"
            />
          </div>

          {/* Saved List */}
          {filtered.length === 0 ? (
            <div className="text-center py-10 text-slate-400 space-y-2">
              <Bookmark className="w-10 h-10 mx-auto text-emerald-300/60" />
              <p className="text-xs font-semibold">No saved items yet</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectItem(item)}
                  className="bg-white rounded-2xl p-3.5 border border-emerald-100 card-elevated flex items-center justify-between gap-3 btn-smooth relative"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100/80 flex items-center justify-center text-emerald-700 flex-shrink-0">
                    <Bookmark className="w-4 h-4" />
                  </div>

                  <div className="flex-1 min-w-0 pr-1">
                    <h3 className="text-xs font-bold text-slate-800 truncate">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs font-black text-emerald-700 tracking-wide mt-0.5">
                      {item.classNumber}
                    </p>
                  </div>

                  {/* 3-dots Menu Button */}
                  <div className="relative">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveMenuId(activeMenuId === item.id ? null : item.id);
                      }}
                      className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg transition-colors"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {/* Dropdown Menu */}
                    {activeMenuId === item.id && (
                      <div className="absolute right-0 top-8 z-30 bg-white rounded-xl shadow-xl border border-slate-100 p-1 w-32 space-y-0.5">
                        <button
                          onClick={(e) => handleCopy(e, item)}
                          className="w-full px-2.5 py-1.5 rounded-lg text-left text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 flex items-center gap-2"
                        >
                          {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedId === item.id ? 'Copied!' : 'Copy'}</span>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveSaved(item.id);
                            setActiveMenuId(null);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 3D Books & Plant Illustration Widget at the bottom (Mockup #6 - 100% Transparent, Unclipped) */}
          <div className="relative pt-4 pb-2 flex justify-center items-center">
            <div className="w-64 h-36 flex items-center justify-center relative z-10">
              <img
                src={booksPlantImg}
                alt="Colon Classification 3D Books and Plant"
                className="w-full h-full object-contain filter drop-shadow-[0_14px_22px_rgba(2,44,28,0.22)]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
