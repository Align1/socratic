
import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background-light dark:bg-background-dark font-display antialiased transition-colors duration-300 overflow-hidden">
      {/* Subtle Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none mix-blend-multiply dark:mix-blend-overlay"
        style={{
          backgroundImage: 'radial-gradient(#181611 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      ></div>

      {/* Main Content Wrapper */}
      <div className="relative z-10 flex flex-col items-center justify-center space-y-8 px-8">
        {/* Logo / Brand Name */}
        <div className="text-center group">
          <h1 className="text-[#181611] dark:text-[#f2f0e9] tracking-[0.25em] text-4xl sm:text-5xl font-bold uppercase leading-tight select-none">
            Socratic<span className="text-primary inline-block transition-transform duration-700 group-hover:-translate-y-1">.</span>
          </h1>
        </div>

        {/* Divider Line */}
        <div className="h-px w-16 bg-gradient-to-r from-transparent via-primary/60 to-transparent dark:via-primary/40"></div>

        {/* Quote */}
        <div className="max-w-xs text-center">
          <p className="text-[#4a453a] dark:text-[#a8a293] text-xl sm:text-2xl font-normal italic leading-relaxed">
            "Know thyself."
          </p>
        </div>
      </div>

      {/* Bottom Status / Loading Indicator */}
      <div className="absolute bottom-12 flex flex-col items-center gap-3 opacity-60">
        {/* Loading Icon */}
        <span className="material-symbols-outlined text-primary text-2xl animate-pulse">
          hourglass_empty
        </span>

        {/* Version Number */}
        <span className="text-[10px] tracking-[0.2em] text-gray-400 dark:text-gray-600 uppercase font-sans">
          v1.0
        </span>
      </div>
    </div>
  );
};

export default SplashScreen;
