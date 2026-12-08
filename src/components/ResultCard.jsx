import React, { useState } from 'react';
import { Copy, Check, ChevronDown, ChevronUp, Layers, ListOrdered, Share2 } from 'lucide-react';
import StepsAccordion from './StepsAccordion.jsx';

export default function ResultCard({ result }) {
  const [copied, setCopied] = useState(false);
  const [showSteps, setShowSteps] = useState(true);

  if (!result) return null;

  const handleCopy = () => {
    if (result?.classNumber) {
      navigator.clipboard.writeText(result.classNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl shadow-black/40 space-y-5">
      {/* Top Bar: Title & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <div>
          <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Synthesised CC Class Number
          </span>
          <h2 className="text-sm font-medium text-slate-300 italic truncate max-w-md">
            "{result.rawTitle}"
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 text-xs font-medium bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-full">
            Basic Class: <strong className="text-white">{result.mainClass?.name} ({result.mainClass?.code})</strong>
          </span>
        </div>
      </div>

      {/* Main Class Number Hero */}
      <div className="bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <div className="text-xs text-slate-400 mb-1 font-medium">Colon Classification (6th Edition)</div>
          <div className="text-3xl sm:text-4xl font-extrabold tracking-wide font-mono text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 select-all">
            {result.classNumber}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Formula: <code className="text-slate-400 bg-slate-800/80 px-1.5 py-0.5 rounded font-mono">{result.mainClass?.formula}</code>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all shadow-md active:scale-95 ${
              copied
                ? 'bg-emerald-600 text-white shadow-emerald-600/20'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Class No.</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* PMEST Facet Pills Breakdown */}
      <div>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-2.5">
          <Layers className="w-3.5 h-3.5 text-indigo-400" />
          <span>Facet Structure Breakdown (PMEST):</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {result.facetPills.map((pill, idx) => (
            <div
              key={idx}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/90 border border-slate-700 rounded-xl text-xs"
            >
              <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold text-white ${pill.color}`}>
                {pill.type}
              </span>
              <span className="font-mono font-bold text-white">{pill.code}</span>
              <span className="text-slate-400 text-[11px]">({pill.value})</span>
            </div>
          ))}
        </div>
      </div>

      {/* 8 Steps of Classification Accordion */}
      <div className="border-t border-slate-800 pt-3">
        <button
          onClick={() => setShowSteps(!showSteps)}
          className="w-full flex items-center justify-between py-2 text-xs font-bold text-indigo-300 hover:text-indigo-200 transition-colors"
        >
          <div className="flex items-center gap-2">
            <ListOrdered className="w-4 h-4 text-indigo-400" />
            <span>Ranganathan's 8 Steps of Classification (Rule 0261)</span>
          </div>
          {showSteps ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showSteps && <StepsAccordion steps={result.steps} />}
      </div>
    </div>
  );
}
