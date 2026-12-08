import React from 'react';
import { ArrowLeft, Info } from 'lucide-react';
import bgMain from '../assets/bg_main.png';

export default function FacetStructureScreen({ result, onBack }) {
  if (!result) return null;

  const pills = result.facetPills || [];

  const getPillBadgeStyle = (type) => {
    switch (type) {
      case 'MC':
        return 'bg-[#2563EB] text-white'; // Blue
      case 'P':
        return 'bg-[#16A34A] text-white'; // Green
      case 'M':
        return 'bg-[#D97706] text-white'; // Amber
      case 'E':
        return 'bg-[#DC2626] text-white'; // Red
      case '2P':
        return 'bg-[#0D9488] text-white'; // Teal
      case '2E':
        return 'bg-[#DB2777] text-white'; // Pink/Magenta
      case '3P':
        return 'bg-[#059669] text-white';
      case '4P':
        return 'bg-[#047857] text-white';
      case 'PR':
        return 'bg-[#EA580C] text-white'; // Orange
      case 'S':
        return 'bg-[#0284C7] text-white'; // Sky Blue
      case 'T':
        return 'bg-[#9333EA] text-white'; // Purple
      case 'CI':
        return 'bg-[#4F46E5] text-white';
      default:
        return 'bg-slate-700 text-white';
    }
  };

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
        <div className="flex items-center gap-3 px-5 pt-5 pb-2 text-white">
          <button
            onClick={onBack}
            className="p-1.5 rounded-full hover:bg-white/10 active:scale-95 transition-all text-white"
            title="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <h1 className="text-base font-bold tracking-tight text-white font-serif">
            Facet Structure (PMEST)
          </h1>
        </div>

      {/* Main Container */}
      <div className="px-4 space-y-3">
        {/* Document Info Note */}
        <div className="bg-white rounded-2xl p-3 border border-emerald-100 flex items-center justify-between text-xs text-slate-700 shadow-xs">
          <span className="font-semibold truncate max-w-[220px]">
            "{result.rawTitle}"
          </span>
          <span className="font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200">
            {result.classNumber}
          </span>
        </div>

        {/* Facet Structure White Card (Exact Mockup #4 Style) */}
        <div className="bg-white rounded-3xl p-3 shadow-md border border-emerald-100/90 divide-y divide-emerald-50">
          {pills.map((pill, idx) => (
            <div
              key={idx}
              className="py-3 px-2 flex items-center gap-3.5 first:pt-1 last:pb-1"
            >
              {/* Colored Badge (MC, P, E, 2P, 2E, S, T) */}
              <div
                className={`w-11 h-8 rounded-xl font-black text-xs flex items-center justify-center flex-shrink-0 shadow-xs ${getPillBadgeStyle(
                  pill.type
                )}`}
              >
                {pill.type}
              </div>

              {/* Bold Notation Code */}
              <div className="font-mono font-black text-base text-slate-900 w-14 flex-shrink-0">
                {pill.code}
              </div>

              {/* Term & Hindi Meaning */}
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-bold text-slate-800 leading-tight">
                  {pill.value}
                </p>
                {pill.name && (
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {pill.name}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Educational Note Box on Ranganathan PMEST Rule */}
        <div className="bg-emerald-50/70 rounded-2xl p-4 border border-emerald-200/80 space-y-1.5 text-xs text-slate-700">
          <div className="flex items-center gap-1.5 font-bold text-emerald-900">
            <Info className="w-4 h-4 text-emerald-700" />
            <span>रंगनाथन का PMEST नियम (Decreasing Concreteness)</span>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-600">
            डॉ. रंगनाथन के अनुसार पाँच मूलभूत श्रेणियां घटती हुई मूर्तता (Decreasing Concreteness) के क्रम में व्यवस्थित होती हैं: 
            <strong> Personality [P] &gt; Matter [M] &gt; Energy [E] &gt; Space [S] &gt; Time [T]</strong>। प्रत्येक पक्ष अपने विशिष्ट योजक चिह्न द्वारा जुड़ता है।
          </p>
        </div>
      </div>
    </div>
  </div>
);
}
