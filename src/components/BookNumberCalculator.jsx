import React, { useState } from 'react';
import { Calculator, Copy, Check, ArrowLeft } from 'lucide-react';

export default function BookNumberCalculator({ defaultClassNo = '234;46:51', onBack }) {
  const [classNo, setClassNo] = useState(defaultClassNo);
  const [language, setLanguage] = useState('');
  const [form, setForm] = useState('');
  const [year, setYear] = useState('1985');
  const [volume, setVolume] = useState('');
  const [supplement, setSupplement] = useState('');
  const [copy, setCopy] = useState('');
  const [copied, setCopied] = useState(false);

  // Compute Year Code according to CC Time schedule
  const getYearCode = (yrStr) => {
    if (!yrStr || !yrStr.trim()) return '';
    const yr = parseInt(yrStr.trim(), 10);
    if (isNaN(yr)) return yrStr;
    if (yr >= 2000 && yr <= 2099) return `P${yr.toString().slice(2)}`;
    if (yr >= 1900 && yr <= 1999) return `N${yr.toString().slice(2)}`;
    if (yr >= 1800 && yr <= 1899) return `M${yr.toString().slice(2)}`;
    if (yr >= 1700 && yr <= 1799) return `L${yr.toString().slice(2)}`;
    return yrStr;
  };

  const yearCode = getYearCode(year);
  let bookNumber = '';
  if (language) bookNumber += language;
  if (form) bookNumber += form;
  if (yearCode) bookNumber += (language || form ? ' ' : '') + yearCode;
  if (volume) bookNumber += `.${volume}`;
  if (supplement) bookNumber += `-${supplement}`;
  if (copy && copy !== '1') bookNumber += `;${copy}`;

  const callNumber = `${classNo.trim()} ${bookNumber.trim()}`.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(callNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
            Book Number Calculator
          </h1>
        </div>
      </div>

      <div className="px-4 space-y-4">
        {/* Intro */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-emerald-100 space-y-2">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
            <Calculator className="w-4 h-4 text-emerald-700" />
            <h2>रंगनाथन का ग्रंथ संख्या सूत्र (Book Number Formula)</h2>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            द्विबिन्दु वर्गीकरण में कॉल नंबर (Call Number) = <strong>Class Number + Book Number</strong> होता है। ग्रंथ संख्या पुस्तक के प्रकाशन वर्ष एवं स्वरूप को दर्शाती है।
          </p>
          <div className="bg-emerald-50 rounded-2xl p-3 font-mono text-xs text-emerald-900 font-bold text-center border border-emerald-100">
            Formula: [L] [F] [Y] . [V] - [S] ; [C]
          </div>
        </div>

        {/* Synthesised Call Number Card */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0C3E2D] to-[#063324] p-5 text-center text-white border-2 border-amber-400/90 shadow-lg space-y-2">
          <p className="text-[11px] text-amber-200 uppercase font-semibold tracking-wider">
            Synthesised Call Number (पूर्ण क्रमावस्थांक)
          </p>
          <div className="text-2xl sm:text-3xl font-mono font-extrabold text-amber-300 drop-shadow">
            {callNumber || 'ENTER DATA'}
          </div>
          <div className="flex justify-center pt-2">
            <button
              onClick={handleCopy}
              className={`py-2 px-5 rounded-full font-bold text-xs flex items-center gap-1.5 transition-all active:scale-95 ${
                copied ? 'bg-emerald-500 text-white' : 'bg-emerald-700 hover:bg-emerald-600 text-white'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Call Number'}</span>
            </button>
          </div>
        </div>

        {/* Facet Inputs Card */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-emerald-100 space-y-3">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            ग्रंथ संख्या घटक (Facet Inputs)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Class Number (वर्गांक)
              </label>
              <input
                type="text"
                value={classNo}
                onChange={(e) => setClassNo(e.target.value)}
                className="w-full p-2.5 bg-emerald-50/50 border border-emerald-100 rounded-xl font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Year of Publication (वर्ष - e.g. 1985)
              </label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="1985"
                className="w-full p-2.5 bg-emerald-50/50 border border-emerald-100 rounded-xl font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Volume Number (खंड / भाग)
              </label>
              <input
                type="text"
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
                placeholder="e.g. 1 or 2"
                className="w-full p-2.5 bg-emerald-50/50 border border-emerald-100 rounded-xl font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Copy Number (प्रति क्रमांक)
              </label>
              <input
                type="text"
                value={copy}
                onChange={(e) => setCopy(e.target.value)}
                placeholder="e.g. 2 for second copy"
                className="w-full p-2.5 bg-emerald-50/50 border border-emerald-100 rounded-xl font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
