import React from 'react';
import { ChevronRight, ArrowRight, BookOpen, Layers, Sparkles, Compass, Bookmark, Clock, Scale } from 'lucide-react';
import { TOPIC_CARDS } from '../data/ccData.js';

export default function TopicCards({ onSelectTopic, onExploreMore }) {
  // Display exactly 6 core pillar topic cards on the home page as requested
  const homeTopicCards = TOPIC_CARDS.slice(0, 6);

  const getTopicIcon = (id) => {
    switch (id) {
      case 'pmest':
        return <Layers className="w-4 h-4 text-emerald-400" />;
      case 'steps':
        return <Sparkles className="w-4 h-4 text-blue-400" />;
      case 'common_isolates':
        return <Bookmark className="w-4 h-4 text-amber-400" />;
      case 'space_time':
        return <Clock className="w-4 h-4 text-sky-400" />;
      case 'phase_relations':
        return <Compass className="w-4 h-4 text-purple-400" />;
      case 'devices':
        return <Scale className="w-4 h-4 text-rose-400" />;
      default:
        return <BookOpen className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <section className="space-y-4 pt-1">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm sm:text-base font-bold text-slate-100 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            Essential Colon Classification Topics (मुख्य विषय)
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Key theoretical pillars and rules from CC 6th Edition. Click to read notes.
          </p>
        </div>
      </div>

      {/* Exactly 6 Important Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {homeTopicCards.map((topic) => (
          <div
            key={topic.id}
            onClick={() => onSelectTopic(topic)}
            className="group bg-slate-900 hover:bg-slate-850 active:scale-[0.99] border border-slate-800 hover:border-slate-700 rounded-xl p-4 cursor-pointer transition-all duration-150 flex flex-col justify-between space-y-3 shadow-sm hover:shadow-md hover:border-blue-500/40"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5">
                  {getTopicIcon(topic.id)}
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${topic.badgeColor}`}>
                    {topic.badge}
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 font-medium">
                  {topic.hindiTitle}
                </span>
              </div>

              <h3 className="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-blue-400 transition-colors">
                {topic.title}
              </h3>

              <p className="text-[11px] sm:text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                {topic.summary}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[11px]">
              <span className="font-semibold text-blue-400 group-hover:text-blue-300 transition-colors">
                Read Notes & Rules
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        ))}
      </div>

      {/* More Button: Navigate to multi-page 15-chapter handbook and tools */}
      <div className="pt-2">
        <button
          onClick={onExploreMore}
          className="w-full py-3 px-4 bg-slate-850 hover:bg-slate-800 border border-slate-700/80 hover:border-blue-500/50 rounded-xl flex items-center justify-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-all shadow-sm group active:scale-[0.99]"
        >
          <BookOpen className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
          <span>More Topics & Chapters (संपूर्ण 15 अध्याय एवं 200+ पृष्ठ विस्तृत अध्ययन)</span>
          <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
  );
}
