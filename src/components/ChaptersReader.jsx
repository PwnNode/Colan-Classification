import React, { useState } from 'react';
import { CC_CHAPTERS } from '../data/ccChaptersData.js';
import { BookOpen, ChevronLeft, ChevronRight, List, Search, Type, ArrowLeft } from 'lucide-react';

export default function ChaptersReader({ onBackToHome }) {
  const [currentChapterIdx, setCurrentChapterIdx] = useState(0);
  const [fontSize, setFontSize] = useState('base');
  const [searchQuery, setSearchQuery] = useState('');
  const [showToc, setShowToc] = useState(false);

  const chapter = CC_CHAPTERS[currentChapterIdx] || CC_CHAPTERS[0];

  const handleNext = () => {
    if (currentChapterIdx < CC_CHAPTERS.length - 1) {
      setCurrentChapterIdx(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentChapterIdx > 0) {
      setCurrentChapterIdx(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getTextClass = () => {
    switch (fontSize) {
      case 'sm':
        return 'text-xs sm:text-sm leading-relaxed';
      case 'lg':
        return 'text-base sm:text-lg leading-loose';
      default:
        return 'text-sm sm:text-base leading-relaxed';
    }
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto pb-20 select-none">
      {/* Top Emerald Header */}
      <div className="flex items-center justify-between px-4 pt-3 pb-2.5 bg-gradient-to-r from-[#044F35] to-[#0D7351] text-white rounded-b-2xl shadow-sm">
        <div className="flex items-center gap-2">
          {onBackToHome && (
            <button
              onClick={onBackToHome}
              className="p-1.5 rounded-full hover:bg-white/10 text-white transition-colors"
              title="Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <h1 className="text-base font-bold tracking-tight">
            CC Handbook (200+ Pgs)
          </h1>
        </div>

        <button
          onClick={() => setShowToc(!showToc)}
          className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-bold transition-colors"
        >
          <List className="w-3.5 h-3.5" />
          <span>विषय सूची</span>
        </button>
      </div>

      <div className="px-4 space-y-4">
        {/* Table of Contents Modal */}
        {showToc && (
          <div className="bg-white rounded-3xl p-5 shadow-lg border border-emerald-100 space-y-3 animate-in fade-in">
            <div className="flex items-center justify-between border-b border-emerald-50 pb-2">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                सभी 15 अध्याय (Table of Contents)
              </h3>
              <span className="text-[11px] text-emerald-700 font-mono">15 Chapters</span>
            </div>

            <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">
              {CC_CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.chapterNumber}
                  onClick={() => {
                    setCurrentChapterIdx(idx);
                    setShowToc(false);
                  }}
                  className={`w-full p-2.5 rounded-2xl text-left text-xs transition-all flex items-center justify-between ${
                    idx === currentChapterIdx
                      ? 'bg-emerald-600 text-white font-bold shadow-sm'
                      : 'bg-emerald-50/50 hover:bg-emerald-100/70 text-slate-700'
                  }`}
                >
                  <span className="truncate pr-2">
                    अध्याय {ch.chapterNumber}: {ch.title}
                  </span>
                  <span className="text-[10px] font-mono opacity-80 whitespace-nowrap">
                    पृष्ठ {ch.pageRange}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chapter Reader Card */}
        <article className="bg-white rounded-3xl p-6 shadow-md border border-emerald-100 space-y-5">
          {/* Chapter Metadata */}
          <div className="border-b border-emerald-100 pb-4 space-y-1 text-center">
            <span className="inline-block px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider">
              अध्याय {chapter.chapterNumber} • पृष्ठ {chapter.pageRange}
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 font-serif pt-1">
              {chapter.title}
            </h2>
            <p className="text-xs font-semibold text-emerald-700">
              {chapter.englishTitle}
            </p>
          </div>

          {/* Chapter Summary */}
          <div className="p-3 bg-emerald-50/60 rounded-2xl border border-emerald-100 text-xs text-slate-700 leading-relaxed italic">
            <strong>अध्याय सार:</strong> {chapter.summary}
          </div>

          {/* Chapter Sections Content */}
          <div className={`space-y-6 text-slate-800 ${getTextClass()}`}>
            {chapter.sections?.map((sec, sIdx) => (
              <section key={sIdx} className="space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-emerald-900 border-b border-emerald-100 pb-1">
                  {sec.heading}
                </h3>
                <div className="whitespace-pre-line text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                  {sec.content}
                </div>
              </section>
            ))}
          </div>

          {/* Pagination Navigation */}
          <div className="flex items-center justify-between pt-4 border-t border-emerald-100">
            <button
              onClick={handlePrev}
              disabled={currentChapterIdx === 0}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-xs transition-all ${
                currentChapterIdx === 0
                  ? 'text-slate-300 cursor-not-allowed bg-slate-50'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 active:scale-95'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>पिछला अध्याय</span>
            </button>

            <span className="text-xs font-mono font-bold text-emerald-800">
              {chapter.chapterNumber} / {CC_CHAPTERS.length}
            </span>

            <button
              onClick={handleNext}
              disabled={currentChapterIdx === CC_CHAPTERS.length - 1}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-xs transition-all ${
                currentChapterIdx === CC_CHAPTERS.length - 1
                  ? 'text-slate-300 cursor-not-allowed bg-slate-50'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700 active:scale-95 shadow-sm shadow-emerald-600/30'
              }`}
            >
              <span>अगला अध्याय</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
