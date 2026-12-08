import React from 'react';
import { ArrowRight } from 'lucide-react';
import heroBooksImg from '../assets/hero_3d_books.png';
import bgOnboarding from '../assets/bg_onboarding.png';

export default function OnboardingView({ onGetStarted }) {
  return (
    <div
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden select-none bg-no-repeat bg-cover bg-center"
      style={{
        backgroundImage: `url(${bgOnboarding})`,
        backgroundSize: '100% 100%'
      }}
    >
      {/* Top spacing area for the upper organic curve */}
      <div className="w-full h-20 sm:h-24"></div>

      {/* Main Hero Content (Vertically Balanced) */}
      <div className="px-6 flex flex-col items-center text-center z-10 space-y-3.5 my-auto">
        
        {/* 3D CC Books on Pedestal (Ultra HD, 100% Transparent, Unclipped) */}
        <div className="relative w-72 h-60 sm:w-80 sm:h-64 flex items-center justify-center">
          {/* Soft ambient green radial glow */}
          <div className="absolute inset-0 bg-emerald-400/20 rounded-full blur-2xl transform scale-90 pointer-events-none"></div>

          <img
            src={heroBooksImg}
            alt="Colon Classification 3D Books on Pedestal"
            className="w-full h-full object-contain relative z-10 filter drop-shadow-[0_16px_28px_rgba(2,44,28,0.25)] animate-float"
          />
        </div>

        {/* Typography */}
        <div className="space-y-1">
          <h1 className="text-3xl sm:text-4xl font-serif font-black text-[#043322] tracking-tight leading-tight">
            Colon<br />Classification
          </h1>
          <p className="text-xs sm:text-sm font-sans font-semibold text-[#094831] tracking-wide pt-1">
            Modern Number Generator
          </p>

          {/* Golden Diamond Divider (Exact Reference Style) */}
          <div className="flex items-center justify-center gap-1.5 py-2">
            <span className="w-12 h-[1.5px] bg-gradient-to-r from-transparent via-[#EAB308] to-[#CA8A04]"></span>
            <div className="w-2.5 h-2.5 rotate-45 bg-[#EAB308] shadow-sm shadow-amber-500/60"></div>
            <span className="w-12 h-[1.5px] bg-gradient-to-l from-transparent via-[#EAB308] to-[#CA8A04]"></span>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-xs sm:text-sm text-[#204e3b] max-w-xs leading-relaxed font-medium">
          Generate accurate Colon Classification numbers with PMEST breakdown.
        </p>

        {/* Get Started Button */}
        <div className="w-full max-w-xs pt-3">
          <button
            onClick={onGetStarted}
            className="w-full py-4 px-8 rounded-full bg-gradient-to-r from-[#034d31] via-[#055a3a] to-[#0a6b47] hover:from-[#055a3a] hover:to-[#034d31] active:scale-95 text-white font-black text-sm sm:text-base shadow-[0_14px_30px_-4px_rgba(3,77,49,0.5)] border-t border-emerald-400/30 flex items-center justify-center gap-3 transition-all duration-200"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4 text-emerald-200" />
          </button>
        </div>
      </div>

      {/* Bottom spacing area for the lower organic curves */}
      <div className="w-full h-16 sm:h-20"></div>
    </div>
  );
}
