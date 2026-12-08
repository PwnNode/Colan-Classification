import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Globe,
  RefreshCw,
  Trash2,
  Sparkles,
  ShieldAlert,
  CheckCircle,
  XCircle,
  FileText
} from 'lucide-react';
import { ExpertReviewManager } from '../data/ccL3Engine.js';
import bgMain from '../assets/bg_main.png';

export default function SettingsScreen({
  onBack,
  onResetWelcome,
  onClearAllData
}) {
  const [queue, setQueue] = useState([]);
  const [showQueue, setShowQueue] = useState(false);

  useEffect(() => {
    setQueue(ExpertReviewManager.getQueue());
  }, []);

  const handleApprove = (id, num) => {
    const approvedNum = window.prompt('Confirm or edit approved Class Number for L2 Gold:', num);
    if (approvedNum) {
      ExpertReviewManager.approveToGold(id, approvedNum, 'Approved by user expert');
      setQueue(ExpertReviewManager.getQueue());
      alert(`Title promoted to Gold Standard (L2) with number: ${approvedNum}`);
    }
  };

  const handleReject = (id) => {
    if (window.confirm('Reject this item from expert review?')) {
      ExpertReviewManager.rejectItem(id, 'Rejected by curator');
      setQueue(ExpertReviewManager.getQueue());
    }
  };

  const handleClearQueue = () => {
    if (window.confirm('Clear all items from expert review queue?')) {
      ExpertReviewManager.clearQueue();
      setQueue([]);
    }
  };

  const pendingCount = queue.filter((q) => q.reviewerStatus === 'PENDING').length;

  return (
    <div
      className="relative min-h-screen flex flex-col justify-between pb-28 select-none bg-no-repeat bg-cover bg-center overflow-x-hidden"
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
            className="p-1.5 rounded-full hover:bg-white/10 active:scale-95 transition-all text-white"
            title="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <h1 className="text-base font-bold tracking-tight text-white font-serif">
            Settings & Expert Queue
          </h1>

          <div className="w-8"></div>
        </div>

      <div className="px-4 space-y-4">
        {/* Section 1: Classification Standard */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-emerald-100 space-y-3">
          <div className="flex items-center gap-2.5 text-xs font-bold text-slate-900 border-b border-emerald-50 pb-2">
            <BookOpen className="w-4 h-4 text-emerald-700" />
            <span>वर्गीकरण मानक (Classification Edition)</span>
          </div>
          <div className="text-xs text-slate-700 space-y-1">
            <p className="font-bold text-emerald-800">
              Colon Classification (CC 6th Edition, 1960)
            </p>
            <p className="text-[11px] text-slate-500">
              S.R. Ranganathan. 100% cited with book pages. Strict Accuracy Policy (VERIFIED / ENGINE-CONFIRMED / NEEDS REVIEW).
            </p>
          </div>
        </div>

        {/* Section 2: Expert Review Queue (L3 Review Loop) */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-emerald-100 space-y-3">
          <div className="flex items-center justify-between border-b border-emerald-50 pb-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              <span>विशेषज्ञ समीक्षा कतार (Expert Review Queue)</span>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
              pendingCount > 0 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
            }`}>
              {pendingCount} Pending
            </span>
          </div>

          <p className="text-[11px] text-slate-600 leading-relaxed">
            जिन खोजों में अनिश्चितता होती है वे सीधे यहाँ आती हैं। विशेषज्ञ समीक्षा के बाद इन्हें L2 गोल्ड स्टैंडर्ड में शामिल किया जाता है।
          </p>

          <button
            onClick={() => setShowQueue(!showQueue)}
            className="w-full py-2.5 px-3 rounded-2xl bg-amber-50 hover:bg-amber-100/80 text-amber-900 text-xs font-bold flex items-center justify-between transition-all"
          >
            <span>{showQueue ? 'Hide Review Queue' : `View ${queue.length} Queued Items`}</span>
            <span className="text-[10px] text-amber-800">{showQueue ? '▲ Close' : '▼ Expand'}</span>
          </button>

          {showQueue && (
            <div className="space-y-2 pt-2 border-t border-emerald-50">
              {queue.length === 0 ? (
                <div className="text-center py-4 text-xs text-slate-400">
                  समीक्षा कतार में कोई लंबित शीर्षक नहीं है (No items pending).
                </div>
              ) : (
                <>
                  <div className="flex justify-end">
                    <button
                      onClick={handleClearQueue}
                      className="text-[10px] text-rose-600 hover:text-rose-800 font-bold"
                    >
                      Clear All Queue
                    </button>
                  </div>
                  {queue.map((q) => (
                    <div
                      key={q.id}
                      className="p-3 rounded-2xl border border-slate-200 bg-slate-50 space-y-2 text-xs"
                    >
                      <div className="font-bold text-slate-800">
                        "{q.rawTitle}"
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-mono text-emerald-800 font-bold">
                          Attempt: {q.attemptedNumber}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                          q.reviewerStatus === 'APPROVED'
                            ? 'bg-emerald-100 text-emerald-800'
                            : q.reviewerStatus === 'REJECTED'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {q.reviewerStatus}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500 italic">
                        Reason: {q.reason}
                      </p>

                      {q.reviewerStatus === 'PENDING' && (
                        <div className="flex items-center gap-2 pt-1 border-t border-slate-200">
                          <button
                            onClick={() => handleApprove(q.id, q.attemptedNumber)}
                            className="flex-1 py-1 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] flex items-center justify-center gap-1"
                          >
                            <CheckCircle className="w-3 h-3" />
                            <span>Approve to L2 Gold</span>
                          </button>
                          <button
                            onClick={() => handleReject(q.id)}
                            className="py-1 px-2.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold text-[10px] flex items-center justify-center gap-1"
                          >
                            <XCircle className="w-3 h-3" />
                            <span>Reject</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </>
              )}
            </div>
          )}
        </div>

        {/* Section 3: Languages & Preferences */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-emerald-100 space-y-3">
          <div className="flex items-center gap-2.5 text-xs font-bold text-slate-900 border-b border-emerald-50 pb-2">
            <Globe className="w-4 h-4 text-emerald-700" />
            <span>भाषा एवं इनपुट (Language & Voice)</span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between py-1">
              <div>
                <p className="font-bold text-slate-800">Bilingual Support (द्विभाषी)</p>
                <p className="text-[11px] text-slate-500">हिंदी (देवनागरी), हिंग्लिश एवं अंग्रेजी</p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                Active (सक्रिय)
              </span>
            </div>

            <div className="flex items-center justify-between py-1 border-t border-emerald-50">
              <div>
                <p className="font-bold text-slate-800">Voice Search (आवाज द्वारा खोज)</p>
                <p className="text-[11px] text-slate-500">Hindi (hi-IN) & English Speech Recognition</p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                Enabled
              </span>
            </div>
          </div>
        </div>

        {/* Section 4: App Controls */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-emerald-100 space-y-2.5">
          <div className="flex items-center gap-2.5 text-xs font-bold text-slate-900 border-b border-emerald-50 pb-2">
            <Sparkles className="w-4 h-4 text-emerald-700" />
            <span>प्रारंभिक स्क्रीन एवं डेटा (App Controls)</span>
          </div>

          <button
            onClick={onResetWelcome}
            className="w-full py-2.5 px-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100/80 text-emerald-900 text-xs font-bold flex items-center justify-between transition-all"
          >
            <div className="flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 text-emerald-700" />
              <span>Show Welcome / Onboarding Screen</span>
            </div>
            <span className="text-[10px] text-emerald-700">Open Page 1 ➔</span>
          </button>

          <button
            onClick={onClearAllData}
            className="w-full py-2.5 px-3 rounded-2xl bg-rose-50 hover:bg-rose-100/80 text-rose-800 text-xs font-bold flex items-center justify-between transition-all"
          >
            <div className="flex items-center gap-2">
              <Trash2 className="w-3.5 h-3.5 text-rose-600" />
              <span>Clear History & Saved Cache</span>
            </div>
            <span className="text-[10px] text-rose-600">Reset</span>
          </button>
        </div>

        {/* About App Box */}
        <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl border border-emerald-200/80 text-center space-y-1">
          <p className="font-bold text-emerald-950 text-xs">
            Colon Classification Modern Number Generator
          </p>
          <p className="text-[11px] text-emerald-800">
            3D High-Resolution Nature Edition • Version 1.0.0
          </p>
          <p className="text-[10px] text-slate-500 pt-1">
            Dedicated to Dr. S. R. Ranganathan (1892–1972) • Father of Library Science in India
          </p>
        </div>
      </div>
    </div>
  </div>
);
}
