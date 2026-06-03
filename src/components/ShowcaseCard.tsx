import React from 'react';

interface ShowcaseCardProps {
  title: string;
  description: string;
  className?: string;
  children: React.ReactNode;
}

export function ShowcaseCard({ title, description, className = '', children }: ShowcaseCardProps) {
  return (
    <div className={`group relative bg-white/50 dark:bg-neutral-950/20 border border-neutral-200 dark:border-white/[0.05] hover:bg-white dark:hover:bg-neutral-900/40 hover:border-neutral-300 dark:hover:border-white/10 rounded-3xl overflow-hidden flex flex-col transition-all duration-500 shadow-sm ${className}`}>
      {/* Top subtle highlight */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-neutral-300 dark:via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Main Visual Stage */}
      <div className="absolute inset-0 z-0 flex flex-col items-center justify-center overflow-hidden">
        {children}
      </div>

      {/* Foreground Overlay Text */}
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 z-10 flex flex-col justify-end pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 dark:from-[#0a0a0a] dark:via-[#0a0a0a]/60 to-transparent opacity-80" />
        <div className="relative z-10">
          <h2 className="font-sans text-base sm:text-lg font-medium text-neutral-900 dark:text-neutral-200 mb-1.5 transition-transform duration-500 -translate-y-2 group-hover:translate-y-0">
            {title}
          </h2>
          <p className="text-neutral-500 font-sans text-xs sm:text-sm leading-relaxed max-w-[280px] transition-all duration-500 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
