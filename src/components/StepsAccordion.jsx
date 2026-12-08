import React from 'react';

export default function StepsAccordion({ steps }) {
  if (!steps || steps.length === 0) return null;

  return (
    <div className="mt-3 space-y-2.5">
      {steps.map((st) => (
        <div
          key={st.stepNumber}
          className="bg-slate-950/60 border border-slate-800/90 rounded-xl p-3 text-xs space-y-1.5 transition-all hover:border-slate-700"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold flex items-center justify-center text-[10px] border border-indigo-500/30">
                {st.stepNumber}
              </span>
              <span className="font-semibold text-slate-200">{st.name}</span>
            </div>
            <span className="text-[10px] text-slate-500 hidden sm:inline">
              Step {st.stepNumber}
            </span>
          </div>

          <div className="pl-7">
            <div className="p-2 bg-slate-900/90 border border-slate-800 rounded-lg font-mono text-emerald-400 font-medium break-all select-all">
              {st.content}
            </div>
            <p className="text-[11px] text-slate-400 mt-1 italic">
              {st.explanation}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
