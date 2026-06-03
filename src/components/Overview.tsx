import React from 'react';
import {
  Glassmorphism,
  Transforms3D,
  Typography,
  Filters,
  ClipPath,
  BlendModes,
  Shadows,
  Gradients
} from './Showcases';
import { FeatureId } from '../types';

interface OverviewProps {
  onSelectFeature: (id: FeatureId) => void;
}

export function Overview({ onSelectFeature }: OverviewProps) {
  return (
    <div className="relative min-h-full pb-20 sm:pb-32">
      {/* Background Noise & Glow */}
      <div className="absolute inset-0 opacity-[0.03] z-0 pointer-events-none bg-noise fixed" />
      <div className="absolute top-[-20%] inset-x-0 h-[800px] bg-gradient-to-b from-black/5 dark:from-neutral-800/20 via-transparent to-transparent pointer-events-none blur-3xl opacity-50" />

      {/* Header */}
      <header className="relative pt-12 md:pt-24 pb-12 sm:pb-16 px-4 text-center max-w-4xl mx-auto z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.05] mb-6 sm:mb-8 backdrop-blur-sm pointer-events-none shadow-[inset_0_1px_0_0_rgba(0,0,0,0.05)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 dark:bg-neutral-400" />
          <span className="text-[10px] sm:text-xs font-mono tracking-widest text-neutral-600 dark:text-neutral-400 uppercase">CSS Capabilities</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-tight font-medium mb-4 sm:mb-6 text-neutral-900 dark:text-neutral-200 text-balance leading-[1.15]">
          The standard of <br className="hidden md:block"/>
          <span className="text-neutral-500">modern rendering.</span>
        </h1>
        <p className="text-neutral-600 dark:text-neutral-500 text-sm sm:text-base/relaxed max-w-xl mx-auto font-sans text-balance">
          Explore the powerful visual capabilities of standard CSS presented through beautiful animated interactions. Click any card to enter its playground.
        </p>
      </header>

      {/* Bento Grid Layout */}
      <main className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-4 auto-rows-[280px] sm:auto-rows-[300px] md:auto-rows-[320px]">
        <div onClick={() => onSelectFeature('glassmorphism')} className="md:col-span-2 lg:col-span-2 cursor-pointer cursor-crosshair">
          <Glassmorphism className="h-full w-full" />
        </div>
        <div onClick={() => onSelectFeature('transforms')} className="md:col-span-1 lg:col-span-1 cursor-pointer">
          <Transforms3D className="h-full w-full" />
        </div>

        <div onClick={() => onSelectFeature('typography')} className="md:col-span-1 md:row-span-2 lg:col-span-1 lg:row-span-2 cursor-pointer">
          <Typography className="h-full w-full" />
        </div>
        <div onClick={() => onSelectFeature('filters')} className="md:col-span-1 lg:col-span-2 cursor-pointer">
          <Filters className="h-full w-full" />
        </div>

        <div onClick={() => onSelectFeature('clip-path')} className="md:col-span-1 lg:col-span-1 cursor-pointer">
          <ClipPath className="h-full w-full" />
        </div>
        <div onClick={() => onSelectFeature('blend-modes')} className="md:col-span-1 lg:col-span-1 cursor-pointer">
          <BlendModes className="h-full w-full" />
        </div>

        <div onClick={() => onSelectFeature('shadows')} className="md:col-span-2 lg:col-span-2 cursor-pointer">
          <Shadows className="h-full w-full" />
        </div>
        <div onClick={() => onSelectFeature('gradients')} className="md:col-span-2 lg:col-span-1 cursor-pointer">
          <Gradients className="h-full w-full" />
        </div>
      </main>
    </div>
  );
}
