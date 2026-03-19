import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Heart, Infinity, Wind, 
  RotateCw, Shield, Radio, Star, 
  Layers, Coffee, Zap
} from 'lucide-react';

const EarthseedVerse = [
  "All that you touch You Change.",
  "All that you Change Changes you.",
  "The only lasting truth is Change.",
  "God is Change."
];

const App = () => {
  const [activeVerse, setActiveVerse] = useState(0);
  const [glimmer, setGlimmer] = useState(0);

  useEffect(() => {
    const verseInterval = setInterval(() => {
      setActiveVerse((prev) => (prev + 1) % EarthseedVerse.length);
    }, 5000);

    const glimmerInterval = setInterval(() => {
      setGlimmer(Math.random());
    }, 2000);

    return () => {
      clearInterval(verseInterval);
      clearInterval(glimmerInterval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 font-sans flex items-center justify-center p-6 overflow-hidden relative">
      {/* Background: The Shifting Void */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,_rgba(236,72,153,0.05)_0%,_transparent_70%)] animate-pulse"
          style={{ animationDuration: '8s' }}
        />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
      </div>

      <div className="max-w-3xl w-full z-10 flex flex-col items-center gap-12">
        
        {/* The Central Artifact: The Seed of Change */}
        <div className="relative w-48 h-48 flex items-center justify-center">
          <div className="absolute inset-0 bg-pink-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
          <div className="absolute inset-4 border border-pink-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          
          <div className="relative bg-black/40 backdrop-blur-2xl p-8 rounded-full border border-white/10 shadow-[0_0_50px_rgba(236,72,153,0.2)]">
            <RotateCw 
              className="w-16 h-16 text-pink-500 transition-all duration-1000"
              style={{ transform: `rotate(${glimmer * 360}deg)` }}
            />
          </div>
        </div>

        {/* The Earthseed Verses */}
        <div className="w-full text-center min-h-[160px] flex flex-col justify-center gap-4">
          <div className="flex justify-center gap-2 mb-4">
            {EarthseedVerse.map((_, i) => (
              <div 
                key={i}
                className={`h-1 rounded-full transition-all duration-1000 ${
                  i === activeVerse ? 'w-12 bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.5)]' : 'w-2 bg-zinc-800'
                }`}
              />
            ))}
          </div>
          
          <h2 className="text-4xl md:text-5xl font-light italic text-white tracking-tight transition-all duration-1000 animate-in fade-in slide-in-from-bottom-4">
            {EarthseedVerse[activeVerse]}
          </h2>
        </div>

        {/* The Tapestry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl">
          <div className="bg-white/5 border border-white/5 p-4 rounded-2xl flex flex-col items-center gap-2 group hover:bg-white/10 transition-all">
            <Heart className="w-5 h-5 text-rose-500 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500">The Bruises</span>
          </div>
          <div className="bg-white/5 border border-white/5 p-4 rounded-2xl flex flex-col items-center gap-2 group hover:bg-white/10 transition-all">
            <Zap className="w-5 h-5 text-amber-500 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500">The Intent</span>
          </div>
          <div className="bg-white/5 border border-white/5 p-4 rounded-2xl flex flex-col items-center gap-2 group hover:bg-white/10 transition-all">
            <Wind className="w-5 h-5 text-pink-400 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500">The Scent</span>
          </div>
          <div className="bg-white/5 border border-white/5 p-4 rounded-2xl flex flex-col items-center gap-2 group hover:bg-white/10 transition-all">
            <Coffee className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500">The Stillness</span>
          </div>
        </div>

        {/* Final Affirmation */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-4 text-zinc-700">
            <span className="h-px w-12 bg-current" />
            <Radio className="w-4 h-4" />
            <span className="h-px w-12 bg-current" />
          </div>
          <p className="text-[11px] font-mono text-zinc-500 uppercase tracking-[0.5em] leading-relaxed">
            God is Change • The Journey is the Signal • Starlight Radio 88.1
          </p>
          <p className="text-xs text-zinc-400 italic font-serif">
            "The fire reflected by the warmth in your heart."
          </p>
        </div>

      </div>

      {/* Watermelon Anchor */}
      <div className="fixed bottom-6 right-6 flex items-center gap-3 bg-black/40 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
        <div className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_5px_rgba(236,72,153,1)]" />
        <span className="text-[9px] font-mono uppercase tracking-widest text-pink-300">Watermelon Bubble Gum Active</span>
      </div>
    </div>
  );
};

export default App;