import React, { useState } from 'react';
import { Search, Mic, MicOff, X, Layers, ClipboardList, Bookmark, Settings, BookOpen, Calculator, FileText } from 'lucide-react';
import goldEmblemImg from '../assets/gold_emblem.png';
import booksPlantImg from '../assets/books_plant_widget.png';
import bgMain from '../assets/bg_main.png';

export default function HomeDashboard({
  query,
  setQuery,
  onSearch,
  onNavigate,
  onSelectSample
}) {
  const [cardPage, setCardPage] = useState(0); // 0: first 4 cards, 1: next 4 cards
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState(null);

  // Voice Search handler
  const handleVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechError('Voice search not supported on this device/browser.');
      setTimeout(() => setSpeechError(null), 3000);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'hi-IN'; // Recognizes Hindi and English words
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setSpeechError(null);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setQuery(transcript);
          setIsListening(false);
          onSearch(transcript);
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error !== 'no-speech') {
          setSpeechError(`Voice error: ${event.error}`);
          setTimeout(() => setSpeechError(null), 3000);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (e) {
      setIsListening(false);
      setSpeechError('Microphone permission required');
      setTimeout(() => setSpeechError(null), 3000);
    }
  };

  const page1Cards = [
    {
      id: 'generate',
      title: 'Generate\nClass No.',
      icon: Layers,
      action: () => onSearch(query)
    },
    {
      id: 'history',
      title: 'History',
      icon: ClipboardList,
      action: () => onNavigate('history')
    },
    {
      id: 'saved',
      title: 'Saved',
      icon: Bookmark,
      action: () => onNavigate('saved')
    },
    {
      id: 'settings',
      title: 'Settings',
      icon: Settings,
      action: () => onNavigate('settings')
    }
  ];

  const page2Cards = [
    {
      id: 'chapters',
      title: 'Chapters\n(200+ Pgs)',
      icon: BookOpen,
      action: () => onNavigate('chapters')
    },
    {
      id: 'schedules',
      title: 'Schedules\n(35+ MC)',
      icon: Layers,
      action: () => onNavigate('schedules')
    },
    {
      id: 'booknumber',
      title: 'Book Number\nCalculator',
      icon: Calculator,
      action: () => onNavigate('booknumber')
    },
    {
      id: 'research',
      title: 'Research\nPaper (PDF)',
      icon: FileText,
      action: () => onNavigate('research')
    }
  ];

  const currentCards = cardPage === 0 ? page1Cards : page2Cards;

  return (
    <div
      className="relative min-h-screen flex flex-col justify-between pb-32 select-none bg-no-repeat bg-cover bg-center overflow-x-hidden"
      style={{
        backgroundImage: `url(${bgMain})`,
        backgroundSize: '100% 100%'
      }}
    >
      {/* Top Header Section (Sitting cleanly in the top dark-green curve of bg_main.png) */}
      <div className="pt-5 pb-2 px-5 text-center text-white relative z-10">
        {/* Gold Emblem with Laurel Wreath */}
        <div className="flex justify-center mb-1">
          <img
            src={goldEmblemImg}
            alt="Colon Classification Emblem"
            className="w-14 h-8 object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
          />
        </div>

        {/* Header Title */}
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight font-serif text-white">
          Colon Classification
        </h1>
        <p className="text-[11px] sm:text-xs text-emerald-100/90 font-medium tracking-wide mt-0.5">
          Modern Number Generator
        </p>

        {/* Gold Diamond Ornament Divider */}
        <div className="flex items-center justify-center gap-1.5 pt-1.5">
          <span className="w-12 h-[1.5px] bg-gradient-to-r from-transparent via-[#EAB308] to-[#CA8A04]"></span>
          <div className="w-2.5 h-2.5 rotate-45 bg-[#EAB308] shadow-sm shadow-amber-500/60"></div>
          <span className="w-12 h-[1.5px] bg-gradient-to-l from-transparent via-[#EAB308] to-[#CA8A04]"></span>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="px-5 space-y-4 pt-2 z-20 relative flex-1">
        
        {/* Search Bar (Rounded White Pill with Voice Mic & Rich Soft Shadow) */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (query && query.trim()) onSearch(query);
          }}
          className="relative bg-white rounded-full card-elevated border border-emerald-100/90 px-4 py-3 flex items-center gap-2.5 transition-all focus-within:ring-2 focus-within:ring-emerald-500/30"
        >
          <Search className="w-5 h-5 text-slate-500 flex-shrink-0" />

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter topic / title..."
            className="w-full bg-transparent text-xs sm:text-sm text-slate-800 placeholder-slate-400 outline-none font-medium"
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Voice Search Button */}
          <button
            type="button"
            onClick={handleVoiceSearch}
            className={`p-1.5 rounded-full transition-all active:scale-95 flex-shrink-0 ${
              isListening ? 'text-rose-500 animate-pulse' : 'text-slate-400 hover:text-emerald-700'
            }`}
            title="Voice Search (Hindi / English)"
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
        </form>

        {/* Listening / Error Indicator */}
        {isListening && (
          <div className="text-center py-1.5 px-3 bg-emerald-100 border border-emerald-300 rounded-full text-xs text-emerald-800 font-bold flex items-center justify-center gap-2 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
            सुन रहे हैं... बोलिए (Listening...)
          </div>
        )}
        {speechError && (
          <div className="text-center py-1 px-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-600 font-medium">
            {speechError}
          </div>
        )}

        {/* 4 Quick Feature Cards Grid (2x2) with Rich Depth & Soft Shadows */}
        <div className="space-y-2 pt-1">
          <div className="grid grid-cols-2 gap-3.5 transition-all duration-300">
            {currentCards.map((card) => {
              const Icon = card.icon;
              const isGenerate = card.id === 'generate';
              return (
                <button
                  key={card.id}
                  onClick={card.action}
                  className={`rounded-[26px] p-5 border flex flex-col items-center justify-center text-center space-y-2.5 btn-smooth card-elevated group min-h-[112px] relative overflow-hidden ${
                    isGenerate
                      ? 'bg-gradient-to-br from-[#E4FCEB] via-[#C8F6D6] to-[#ADF0BF] border-[#8FE9A7]'
                      : 'bg-white border-[#DCF2E4] hover:border-emerald-300'
                  }`}
                >
                  {/* Radiant spotlight on Generate card */}
                  {isGenerate && (
                    <div className="absolute top-0 left-0 w-24 h-24 bg-white/70 rounded-full blur-xl pointer-events-none"></div>
                  )}

                  <div className="w-10 h-10 flex items-center justify-center text-[#15803D] relative z-10">
                    <Icon className="w-8 h-8" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#0c3825] whitespace-pre-line leading-tight relative z-10">
                    {card.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setCardPage(0)}
              className={`h-1.5 rounded-full transition-all ${
                cardPage === 0 ? 'w-6 bg-[#045638]' : 'w-2 bg-emerald-300/70'
              }`}
              aria-label="First 4 Cards"
            />
            <button
              type="button"
              onClick={() => setCardPage(1)}
              className={`h-1.5 rounded-full transition-all ${
                cardPage === 1 ? 'w-6 bg-[#045638]' : 'w-2 bg-emerald-300/70'
              }`}
              aria-label="Next 4 Cards"
            />
          </div>
        </div>

        {/* 3D Books & Plant Illustration (100% Transparent, Unclipped, Sits Naturally on Mint Surface) */}
        <div className="relative pt-2 pb-2 flex justify-center items-center">
          <div className="w-64 h-36 sm:w-72 sm:h-40 flex items-center justify-center relative z-10">
            <img
              src={booksPlantImg}
              alt="Colon Classification 3D Books and Plant"
              className="w-full h-full object-contain filter drop-shadow-[0_14px_22px_rgba(2,44,28,0.22)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
