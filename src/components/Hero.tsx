/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, ArrowDown, Play, LayoutGrid } from 'lucide-react';
// Reference the generated image as asset string
const heroBg = "/src/assets/images/cms_hero_bg_1779607529094.png";

interface HeroProps {
  onExploreClick: () => void;
}

export function Hero({ onExploreClick }: HeroProps) {
  const tickerServices = [
    'FILM PRODUCTION',
    'MUSIC PRODUCTION',
    'CMS CULTURAL ACADEMY (DANCE, ACTING, MODELING)',
    'DIGITAL MARKETING',
    'INFLUENCER MARKETING',
    'BRAND COLLABORATION',
    'DANCE FLOOR RENT',
    'PHOTO STUDIO RENT'
  ];

  return (
    <div className="relative min-h-[85vh] flex flex-col justify-center overflow-hidden bg-neutral-950 text-white">
      {/* Visual Backdrop Overlay */}
      <div className="absolute inset-0 z-0 opacity-40 select-none pointer-events-none">
        <img
          src={heroBg}
          alt="Creative Motion Studio Banner"
          className="w-full h-full object-cover scale-105 filter blur-[1px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-transparent to-neutral-950" />
      </div>

      {/* Dynamic light accent bars */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-rose-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 -right-20 w-80 h-80 bg-violet-600/15 blur-[120px] rounded-full pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 pt-12 pb-6 flex flex-col items-center text-center">
        {/* Elite Agency Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-[10px] font-mono font-black text-neutral-400 uppercase tracking-widest mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
          The Premier Media Solutions Agency
        </div>

        {/* Elegant Display Headline */}
        <h1 className="font-sans font-black text-4xl sm:text-6xl md:text-8xl leading-none tracking-tighter text-white mb-6 uppercase italic">
          Creative Motion <br />
          <span className="text-rose-500">
            Studio — CMS
          </span>
        </h1>

        {/* Cinematic Subheadline */}
        <p className="max-w-2xl text-neutral-400 font-sans text-xs sm:text-sm md:text-base leading-relaxed mb-10 tracking-wide uppercase">
          CMS delivers professional end-to-end creative ecosystem experiences. We bridge world-class dance training with high-fashion portfolios, acting curricula, visual content creation, and premier performance stages.
        </p>

        {/* Cinematic CTA Button Row */}
        <div className="flex flex-col sm:flex-row gap-5 items-center justify-center w-full max-w-md">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-rose-600 hover:bg-rose-500 text-white font-sans font-extrabold text-xs uppercase tracking-widest px-10 py-4.5 rounded-full shadow-lg shadow-rose-950/20 active:scale-95 transition-all cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4" />
            Explore Services
          </button>
        </div>

        {/* Action Suggestion Text */}
        <div className="mt-14 flex flex-col items-center gap-2 cursor-pointer text-neutral-500 hover:text-white transition-colors" onClick={onExploreClick}>
          <span className="text-xs font-mono tracking-widest uppercase">Scroll to Workspace</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>

      {/* Ticker Tape Infinite horizontal scroller */}
      <div className="mt-auto py-5 bg-neutral-900 border-t border-b border-white/5 overflow-hidden w-full select-none">
        <div className="flex w-[200%] gap-12 whitespace-nowrap animate-infinite-scroll">
          {/* Repeat Twice for infinite feel */}
          {[...tickerServices, ...tickerServices].map((service, idx) => (
            <div key={idx} className="flex items-center gap-4 text-xs font-mono font-bold tracking-[0.25em] text-neutral-500">
              <span>{service}</span>
              <span className="w-2 h-2 rotate-45 bg-amber-500/50" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
