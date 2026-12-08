import React from 'react';
import { CC_RESEARCH_PAPER } from '../data/ccResearchPaperData.js';
import { FileText, Printer, CheckCircle2, Target, Lightbulb, Compass, BookOpen, Layers } from 'lucide-react';

function SvgPieChart({ data }) {
  let cumulativePercent = 0;

  function getCoordinatesForPercent(percent) {
    const x = Math.cos(2 * Math.PI * percent);
    const y = Math.sin(2 * Math.PI * percent);
    return [x, y];
  }

  const slices = data.map((slice) => {
    const [startX, startY] = getCoordinatesForPercent(cumulativePercent);
    cumulativePercent += slice.percent / 100;
    const [endX, endY] = getCoordinatesForPercent(cumulativePercent);
    const largeArcFlag = slice.percent / 100 > 0.5 ? 1 : 0;
    const pathData = [
      'M 0 0',
      `L ${startX} ${startY}`,
      `A 1 1 0 ${largeArcFlag} 1 ${endX} ${endY}`,
      'Z'
    ].join(' ');
    return { pathData, color: slice.color, percent: slice.percent, label: slice.label, count: slice.count };
  });

  return (
    <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-4 px-4 bg-slate-950/70 rounded-2xl border border-slate-800 my-4 print:bg-white print:border-gray-300">
      <div className="relative w-40 h-40 flex-shrink-0">
        <svg viewBox="-1.05 -1.05 2.1 2.1" className="w-full h-full transform -rotate-90">
          {slices.map((s, idx) => (
            <path
              key={idx}
              d={s.pathData}
              fill={s.color}
              stroke="#020617"
              strokeWidth="0.03"
              className="hover:opacity-90 transition-opacity"
            />
          ))}
        </svg>
      </div>

      <div className="space-y-2 text-xs flex-1 max-w-sm">
        {data.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between gap-3 text-slate-300 print:text-black">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
              <span className="font-medium">{item.label}</span>
            </div>
            <div className="font-bold whitespace-nowrap text-right">
              <span className="text-white print:text-black">{item.percent}%</span>
              <span className="text-slate-500 print:text-gray-600 text-[11px] ml-1">({item.count})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ResearchPaperView() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-10">
      {/* Top Banner / Print Control */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-md print:hidden">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
              UGC-CARE Academic Standard • Empirical Survey Paper
            </span>
            <h2 className="text-sm sm:text-base font-bold text-white">
              शोध पत्र: द्विबिन्दु वर्गीकरण (Colon Classification) का सर्वेक्षण अध्ययन
            </h2>
          </div>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-md shadow-blue-600/30 active:scale-95"
        >
          <Printer className="w-4 h-4" />
          <span>प्रिंट करें / Save as PDF</span>
        </button>
      </div>

      {/* Main Research Paper Document */}
      <article className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl text-slate-200 space-y-8 font-sans print:bg-white print:text-black print:p-0 print:border-none print:shadow-none">
        
        {/* Title Header */}
        <header className="text-center space-y-3 border-b border-slate-800 pb-6 print:border-black">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug underline decoration-blue-500 underline-offset-8 print:text-black">
            {CC_RESEARCH_PAPER.title}
          </h1>
          <h2 className="text-sm sm:text-lg font-bold text-blue-400 print:text-black">
            {CC_RESEARCH_PAPER.subtitle}
          </h2>

          <div className="pt-2 text-xs sm:text-sm text-slate-300 space-y-1 print:text-black">
            {CC_RESEARCH_PAPER.authors.map((auth, idx) => (
              <p key={idx} className="font-bold text-sm sm:text-base">
                {auth.name} <span className="font-normal text-xs text-slate-400 print:text-gray-700">({auth.role})</span>
              </p>
            ))}
            <p className="text-slate-400 print:text-gray-700 text-xs italic">
              {CC_RESEARCH_PAPER.affiliation}
            </p>
            <p className="text-[11px] text-blue-400/90 font-mono pt-1">
              {CC_RESEARCH_PAPER.journalInfo}
            </p>
          </div>
        </header>

        {/* सारांश (Abstract) */}
        <section className="bg-slate-950/70 border border-slate-800 rounded-2xl p-5 space-y-3 print:bg-gray-50 print:border-gray-400">
          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 print:text-black flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            सारांश (Abstract) :-
          </h3>
          <div className="text-xs sm:text-sm leading-relaxed text-slate-300 text-justify whitespace-pre-line print:text-black">
            {CC_RESEARCH_PAPER.abstract}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-1.5 text-xs">
            <strong className="text-slate-400 font-semibold print:text-black">बीज शब्द (Keywords):</strong>
            {CC_RESEARCH_PAPER.keywords.map((kw, i) => (
              <span
                key={i}
                className="px-2.5 py-0.5 rounded-lg bg-slate-800/80 text-blue-300 text-[11px] font-medium border border-slate-700/60 print:bg-gray-200 print:text-black print:border-gray-300"
              >
                {kw}
              </span>
            ))}
          </div>
        </section>

        {/* प्रस्तावना (Introduction) */}
        <section className="space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-blue-300 border-b border-slate-800 pb-1.5 print:text-black print:border-gray-400">
            प्रस्तावना (Introduction) :-
          </h3>
          <div className="text-xs sm:text-sm leading-relaxed text-slate-300 text-justify whitespace-pre-line print:text-black">
            {CC_RESEARCH_PAPER.introduction}
          </div>
        </section>

        {/* छात्र-छात्राओं द्वारा द्विबिन्दु वर्गीकरण का उपयोग */}
        <section className="space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-blue-300 border-b border-slate-800 pb-1.5 print:text-black print:border-gray-400 flex items-center gap-2">
            ❖ {CC_RESEARCH_PAPER.usesSection.heading} :-
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 print:text-black">
            {CC_RESEARCH_PAPER.usesSection.description}
          </p>
          <ul className="space-y-1.5 pl-4 list-disc text-xs sm:text-sm text-slate-300 print:text-black">
            {CC_RESEARCH_PAPER.usesSection.points.map((pt, idx) => (
              <li key={idx} className="leading-relaxed">{pt}</li>
            ))}
          </ul>
        </section>

        {/* द्विबिन्दु वर्गीकरण के लाभ */}
        <section className="space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-blue-300 border-b border-slate-800 pb-1.5 print:text-black print:border-gray-400 flex items-center gap-2">
            ❖ {CC_RESEARCH_PAPER.benefitsSection.heading} :-
          </h3>
          <ul className="space-y-1.5 pl-4 list-disc text-xs sm:text-sm text-slate-300 print:text-black">
            {CC_RESEARCH_PAPER.benefitsSection.points.map((pt, idx) => (
              <li key={idx} className="leading-relaxed">{pt}</li>
            ))}
          </ul>
        </section>

        {/* अध्ययन का क्षेत्र */}
        <section className="space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-blue-300 border-b border-slate-800 pb-1.5 print:text-black print:border-gray-400 flex items-center gap-2">
            ❖ {CC_RESEARCH_PAPER.scopeSection.heading} :-
          </h3>
          <div className="text-xs sm:text-sm leading-relaxed text-slate-300 text-justify whitespace-pre-line print:text-black">
            {CC_RESEARCH_PAPER.scopeSection.content}
          </div>
        </section>

        {/* परिकल्पना (Hypotheses) */}
        <section className="space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-blue-300 border-b border-slate-800 pb-1.5 print:text-black print:border-gray-400 flex items-center gap-2">
            ❖ परिकल्पना (Hypotheses) :-
          </h3>
          <div className="space-y-2 text-xs sm:text-sm text-slate-300 print:text-black">
            {CC_RESEARCH_PAPER.hypotheses.map((hypo, idx) => (
              <p key={idx} className="leading-relaxed">
                <span className="font-bold text-blue-400 print:text-black">({idx + 1})</span> {hypo}
              </p>
            ))}
          </div>
        </section>

        {/* उद्देश्य (Objectives) - Explicitly Requested by User */}
        <section className="space-y-3 bg-blue-950/20 border border-blue-900/40 rounded-2xl p-5 print:bg-gray-50 print:border-gray-400">
          <h3 className="text-sm sm:text-base font-bold text-blue-400 border-b border-blue-800/40 pb-1.5 print:text-black print:border-gray-400 flex items-center gap-2">
            <Target className="w-4 h-4 text-blue-400 print:text-black" />
            ❖ उद्देश्य (Objectives) :-
          </h3>
          <div className="space-y-2 text-xs sm:text-sm text-slate-200 print:text-black">
            {CC_RESEARCH_PAPER.objectives.map((obj, idx) => (
              <p key={idx} className="leading-relaxed">
                <span className="font-bold text-blue-400 print:text-black">({idx + 1})</span> {obj}
              </p>
            ))}
          </div>
        </section>

        {/* अध्ययन की विधि (Research Methodology) */}
        <section className="space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-blue-300 border-b border-slate-800 pb-1.5 print:text-black print:border-gray-400 flex items-center gap-2">
            ❖ अध्ययन की विधि (Research Methodology) :-
          </h3>
          <div className="text-xs sm:text-sm leading-relaxed text-slate-300 text-justify whitespace-pre-line print:text-black">
            {CC_RESEARCH_PAPER.methodology.content}
          </div>
        </section>

        {/* 5 विस्तृत सारणियां एवं पाई चार्ट्स (Tables 01 to 05) */}
        <section className="space-y-8">
          <div className="border-t-2 border-slate-800 pt-6">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
              आंकड़ा विश्लेषण एवं परिणाम (Data Analysis & Findings)
            </span>
            <h2 className="text-base sm:text-xl font-bold text-white mt-1">
              सारणीबद्ध विश्लेषण एवं विज़ुअल प्रस्तुतीकरण (Tables & Charts)
            </h2>
          </div>

          {CC_RESEARCH_PAPER.tables.map((table, tIdx) => (
            <div key={table.tableNo} className="space-y-4 bg-slate-950/40 border border-slate-800 rounded-3xl p-5 sm:p-6 print:bg-white print:border-gray-400 print:p-0">
              {/* Question Heading */}
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-blue-300 print:text-black">
                  ({tIdx + 1}) {table.question}
                </h4>
                <p className="text-xs text-slate-400 print:text-gray-700 mt-1">
                  {table.introText}
                </p>
              </div>

              {/* Table Heading */}
              <div className="text-center font-bold text-xs sm:text-sm text-white print:text-black">
                सारणी क्रमांक {table.tableNo}
              </div>

              {/* Table Data */}
              <div className="overflow-x-auto rounded-xl border border-slate-800 print:border-gray-400">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-800/80 text-slate-200 border-b border-slate-700 print:bg-gray-200 print:text-black">
                      {table.headers.map((h, i) => (
                        <th
                          key={i}
                          className={`px-3.5 py-2.5 font-bold ${
                            i === 0 ? 'w-12 text-center' : i >= 2 ? 'w-24 text-right' : ''
                          }`}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="border-b border-slate-800/60 hover:bg-slate-800/40 transition-colors print:border-gray-300"
                      >
                        <td className="px-3.5 py-2 text-center font-mono text-slate-400 print:text-black">
                          {row.sno}
                        </td>
                        <td className="px-3.5 py-2 font-medium text-slate-300 print:text-black">
                          {row.item}
                        </td>
                        <td className="px-3.5 py-2 text-right font-mono font-bold text-white print:text-black">
                          {row.count}
                        </td>
                        <td className="px-3.5 py-2 text-right font-mono font-bold text-blue-400 print:text-black">
                          {row.percent}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* SVG Vector Pie Chart */}
              <SvgPieChart data={table.pieData} />

              {/* Interpretation / Analysis */}
              <div className="p-3.5 bg-blue-950/20 border border-blue-900/30 rounded-xl text-xs text-slate-300 print:bg-gray-100 print:text-black print:border-gray-300 leading-relaxed text-justify">
                <strong>विश्लेषण:</strong> {table.analysis}
              </div>
            </div>
          ))}
        </section>

        {/* निष्कर्ष एवं सुझाव (Findings & Suggestions) */}
        <section className="space-y-4 border-t border-slate-800 pt-6 print:border-gray-400">
          <h3 className="text-sm sm:text-base font-bold text-blue-300 print:text-black">
            ❖ निष्कर्ष एवं सुझाव (Conclusion & Suggestions) :-
          </h3>
          <div className="space-y-2 text-xs sm:text-sm text-slate-300 print:text-black text-justify leading-relaxed">
            <p>
              <strong className="text-white print:text-black">निष्कर्ष :- </strong>
              {CC_RESEARCH_PAPER.conclusionAndSuggestions.conclusion}
            </p>
            <p className="pt-2">
              <strong className="text-white print:text-black">सुझाव :- </strong>
              {CC_RESEARCH_PAPER.conclusionAndSuggestions.suggestions}
            </p>
          </div>
        </section>

        {/* संदर्भ (References) */}
        <section className="space-y-3 border-t border-slate-800 pt-6 print:border-gray-400">
          <h3 className="text-sm sm:text-base font-bold text-blue-300 print:text-black">
            ❖ संदर्भ ग्रंथ सूची (References) :-
          </h3>
          <ol className="space-y-1.5 pl-5 list-decimal text-xs text-slate-400 print:text-gray-800">
            {CC_RESEARCH_PAPER.references.map((ref, idx) => (
              <li key={idx} className="leading-relaxed">{ref}</li>
            ))}
          </ol>
        </section>

        {/* Footer Note */}
        <footer className="border-t border-slate-800 pt-4 text-center text-xs text-slate-500 print:border-gray-300 print:text-gray-600">
          <p>© 2026 गुरु घासीदास केन्द्रीय विश्वविद्यालय (GGU) बिलासपुर • पुस्तकालय एवं सूचना विज्ञान विभाग</p>
          <p className="text-[11px] text-slate-600 print:text-gray-500 mt-0.5">
            द्विबिन्दु वर्गीकरण (Colon Classification 6th Ed.) आधुनिक शोध एवं स्वचालन परियोजना
          </p>
        </footer>
      </article>
    </div>
  );
}
