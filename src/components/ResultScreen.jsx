import React, { useState } from 'react';
import {
  ArrowLeft,
  Copy,
  Check,
  Layers,
  Sigma,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Share2,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  Send,
  FileText
} from 'lucide-react';
import { ExpertReviewManager } from '../data/ccL3Engine.js';
import bgMain from '../assets/bg_main.png';

export default function ResultScreen({
  result,
  onBack,
  onOpenFacets,
  isSaved,
  onToggleSave
}) {
  const [copied, setCopied] = useState(false);
  const [showFormula, setShowFormula] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [showTable, setShowTable] = useState(true);
  const [sentToReview, setSentToReview] = useState(false);

  if (!result) return null;

  const handleCopy = () => {
    if (result.classNumber) {
      navigator.clipboard.writeText(result.classNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `Colon Classification: ${result.rawTitle}`,
          text: `Colon Classification (6th Edition): ${result.classNumber}\nStatus: ${result.status}\nTitle: ${result.rawTitle}`
        })
        .catch(() => {});
    } else {
      handleCopy();
    }
  };

  const handleSendToQueue = () => {
    ExpertReviewManager.addToQueue(result);
    setSentToReview(true);
    setTimeout(() => setSentToReview(false), 3000);
  };

  const status = result.status || 'ENGINE-CONFIRMED';

  return (
    <div
      className="relative min-h-screen flex flex-col justify-between pb-24 select-none bg-no-repeat bg-cover bg-center overflow-x-hidden"
      style={{
        backgroundImage: `url(${bgMain})`,
        backgroundSize: '100% 100%'
      }}
    >
      <div className="space-y-4">
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-2 text-white">
          <button
            onClick={onBack}
            className="p-2 rounded-full hover:bg-white/10 active:scale-95 transition-all text-white"
            title="Back to Home"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <h1 className="text-base font-bold tracking-tight text-white font-serif">
            Class Number Result
          </h1>

          <button
            onClick={onToggleSave}
            className="p-2 rounded-full hover:bg-white/10 active:scale-95 transition-all"
            title={isSaved ? 'Saved' : 'Save'}
          >
            {isSaved ? (
              <BookmarkCheck className="w-5 h-5 text-amber-300" />
            ) : (
              <Bookmark className="w-5 h-5 text-white" />
            )}
          </button>
        </div>

      {/* Main Result Card */}
      <div className="px-4 space-y-4">
        <div className="bg-white rounded-3xl p-5 card-elevated border border-emerald-100/90 space-y-4">
          
          {/* Synthesised Class Number Pill Badge */}
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-extrabold tracking-wider uppercase shadow-xs">
              <span className="w-4 h-4 rounded-full bg-[#15803D] text-white flex items-center justify-center text-[10px] font-black">+</span>
              SYNTHESISED CC CLASS NUMBER
            </span>
          </div>

          {/* Searched Title in Quotations */}
          <div className="text-center px-2 py-1">
            <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-snug">
              "{result.rawTitle}"
            </h2>
          </div>

          {/* Basic Class Pill */}
          {result.mainClass && (
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-xs font-bold">
                <span className="w-3.5 h-3.5 rounded-full bg-[#15803D] text-white flex items-center justify-center text-[9px] font-black">+</span>
                Basic Class: {result.mainClass.term_en || result.mainClass.name} ({result.mainClass.number || result.mainClass.code})
              </span>
            </div>
          )}

          {/* Metallic Gold-Bordered Deep Emerald Card for Call Number */}
          <div className="relative rounded-2xl p-4 sm:p-5 bg-gradient-to-b from-[#023322] to-[#044830] border-2 border-[#EAB308] ring-2 ring-[#FACC15]/40 shadow-[0_0_20px_rgba(234,179,8,0.35)] text-center overflow-hidden">
            <p className="text-[11px] font-semibold text-emerald-100 tracking-wide mb-1">
              Colon Classification (6th Edition)
            </p>

            <div className="text-2xl sm:text-3xl md:text-4xl font-black tracking-wide font-mono py-1 drop-shadow-md">
              {(() => {
                const num = result.classNumber || '';
                const qIdx = num.search(/['’]/);
                if (qIdx !== -1) {
                  return (
                    <>
                      <span className="text-white">{num.substring(0, qIdx)}</span>
                      <span className="text-[#FACC15]">{num.substring(qIdx)}</span>
                    </>
                  );
                }
                return <span className="text-white">{num || 'Pending'}</span>;
              })()}
            </div>
          </div>

          {/* Copy Button */}
          {result.classNumber && (
            <div className="pt-1">
              <button
                onClick={handleCopy}
                className={`w-full py-3 px-6 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 ${
                  copied
                    ? 'bg-emerald-600 text-white shadow-emerald-600/30'
                    : 'bg-gradient-to-r from-[#064E3B] to-[#047857] hover:from-[#047857] hover:to-[#065F46] text-white shadow-emerald-950/20'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-200" />
                    <span>Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-white" />
                    <span>Copy Class No.</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Constituent Isolates / शीर्षक के पुर्जे (Multi-Part Decomposition) */}
          {result.facetPills && result.facetPills.length > 0 && (
            <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/80 via-white to-emerald-50/40 p-3.5 space-y-2.5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                  शीर्षक के पुर्जे व पक्षांक ({result.facetPills.length} Isolates)
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                  CC 6th Edition
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {result.facetPills.map((p, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 rounded-xl bg-white border border-emerald-100 shadow-2xs text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-9 h-6 rounded-lg text-[10px] font-black flex items-center justify-center text-white flex-shrink-0 shadow-2xs ${
                          p.type === 'MC' ? 'bg-blue-600' :
                          p.type === 'P' ? 'bg-emerald-600' :
                          p.type === '2P' || p.type === '3P' || p.type === '4P' ? 'bg-teal-600' :
                          p.type === 'M' ? 'bg-amber-600' :
                          p.type === 'E' ? 'bg-rose-600' :
                          p.type === '2E' ? 'bg-pink-600' :
                          p.type === 'S' ? 'bg-sky-600' :
                          p.type === 'T' ? 'bg-purple-600' :
                          p.type === 'PR' ? 'bg-orange-600' :
                          'bg-slate-700'
                        }`}
                      >
                        {p.type}
                      </span>
                      <div className="min-w-0">
                        <div className="font-bold text-slate-800 text-[11px] truncate">
                          {p.value}
                        </div>
                        <div className="text-[9px] text-slate-500 font-mono">
                          {p.name || `Facet [${p.type}]`}
                        </div>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0 ml-2">
                      <div className="font-mono font-black text-xs text-emerald-900 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {p.code}
                      </div>
                      {p.book_page && (
                        <div className="text-[9px] text-slate-400 mt-0.5 font-sans">
                          p. {p.book_page}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Expandable Navigation Options (Matching Mockup #3) */}
          <div className="space-y-2.5 pt-2">
            {/* 1. Facet Structure Breakdown (PMEST) */}
            <button
              onClick={onOpenFacets}
              className="w-full p-3.5 rounded-2xl bg-white hover:bg-emerald-50/50 border border-emerald-100/90 shadow-sm flex items-center justify-between transition-all group active:scale-99"
            >
              <div className="flex items-center gap-3 text-xs sm:text-sm font-bold text-slate-800">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700">
                  <Layers className="w-5 h-5" />
                </div>
                <span>Facet Structure Breakdown (PMEST)</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* 2. Formula / Notation Breakdown */}
            <div className="rounded-2xl border border-emerald-100/90 shadow-sm overflow-hidden bg-white">
              <button
                onClick={() => setShowFormula(!showFormula)}
                className="w-full p-3.5 flex items-center justify-between transition-all text-xs sm:text-sm font-bold text-slate-800 hover:bg-emerald-50/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700">
                    <Sigma className="w-5 h-5" />
                  </div>
                  <span>Formula / Notation</span>
                </div>
                <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${showFormula ? 'rotate-90' : ''}`} />
              </button>

              {showFormula && (
                <div className="p-3 bg-emerald-50/40 border-t border-emerald-100 text-xs text-slate-700 space-y-1.5 font-mono">
                  <div className="font-bold text-emerald-900">
                    {result.formula || result.mainClass?.formula || 'CC [P] : [E] [2P] : [2E] . [S] \' [T]'}
                  </div>
                  <p className="text-[11px] font-sans text-slate-600">
                    S.R. Ranganathan Connecting Symbols: Personality [P] (,), Matter [M] (;), Energy [E] (:), Space [S] (.), Time [T] (')
                  </p>
                </div>
              )}
            </div>

            {/* 2. Schedule Citation Table (Word -> Facet -> Number -> Page) */}
            <div className="rounded-2xl border border-emerald-100 overflow-hidden">
              <button
                onClick={() => setShowTable(!showTable)}
                className="w-full p-3 bg-emerald-50/70 hover:bg-emerald-100/70 flex items-center justify-between transition-all text-xs font-bold text-slate-800"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-emerald-600/10 flex items-center justify-center text-emerald-700">
                    <FileText className="w-4 h-4" />
                  </div>
                  <span>CC 6th Edition Schedule Citations</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-emerald-600 transition-transform ${showTable ? 'rotate-180' : ''}`} />
              </button>

              {showTable && result.facetTable && (
                <div className="p-2.5 bg-white border-t border-emerald-100 overflow-x-auto">
                  <table className="w-full text-left text-[11px] border-collapse">
                    <thead>
                      <tr className="bg-emerald-50 text-emerald-900 border-b border-emerald-100">
                        <th className="p-1.5 font-bold">Facet</th>
                        <th className="p-1.5 font-bold">Term (EN / HI)</th>
                        <th className="p-1.5 font-bold">Notation</th>
                        <th className="p-1.5 font-bold">Book Page</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-emerald-50">
                      {result.facetTable.map((row, idx) => (
                        <tr key={idx} className="hover:bg-emerald-50/50">
                          <td className="p-1.5 font-mono font-bold text-emerald-800">{row.facet}</td>
                          <td className="p-1.5 text-slate-800">
                            <div className="font-medium">{row.term_en}</div>
                            {row.term_hi && <div className="text-[10px] text-slate-500">{row.term_hi}</div>}
                          </td>
                          <td className="p-1.5 font-mono font-bold text-amber-700">{row.symbol !== 'None (Direct)' ? row.symbol : ''}{row.number}</td>
                          <td className="p-1.5 text-emerald-700 font-semibold">p. {row.book_page}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>



            {/* 4. 8 Steps in Practical Classification */}
            <div className="rounded-2xl border border-emerald-100 overflow-hidden">
              <button
                onClick={() => setShowSteps(!showSteps)}
                className="w-full p-3 bg-emerald-50/70 hover:bg-emerald-100/70 flex items-center justify-between transition-all text-xs font-bold text-slate-800"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-emerald-600/10 flex items-center justify-center text-emerald-700">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <span>Ranganathan's 8 Steps</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-emerald-600 transition-transform ${showSteps ? 'rotate-180' : ''}`} />
              </button>

              {showSteps && (
                <div className="p-3 bg-white space-y-2.5 text-xs text-slate-700 border-t border-emerald-100 leading-relaxed">
                  {result.steps?.map((st) => (
                    <div key={st.stepNumber} className="border-b border-emerald-50 pb-2 last:border-b-0">
                      <div className="font-bold text-emerald-900 flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] flex items-center justify-center flex-shrink-0">
                          {st.stepNumber}
                        </span>
                        <span>{st.name}</span>
                      </div>
                      <div className="font-mono text-emerald-800 text-[11px] pl-5 font-semibold">
                        {st.content}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="w-full p-3 rounded-2xl bg-white hover:bg-emerald-50 border border-emerald-100 flex items-center justify-center gap-2 text-xs font-bold text-slate-700 transition-all active:scale-98"
            >
              <Share2 className="w-4 h-4 text-emerald-600" />
              <span>Share Call Number</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}
