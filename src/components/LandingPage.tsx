import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

export function LandingPage({ onEnter }: LandingPageProps) {
  return (
    <div className="min-h-[100dvh] w-full bg-neutral-50 dark:bg-[#0a0a0a] text-neutral-900 dark:text-neutral-50 flex flex-col relative overflow-hidden selection:bg-neutral-200 dark:selection:bg-neutral-800">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-[0.03] z-0 pointer-events-none bg-noise" />
      <div className="absolute top-[-20%] inset-x-0 h-[800px] bg-gradient-to-b from-black/5 dark:from-neutral-800/20 via-transparent to-transparent pointer-events-none blur-3xl opacity-50" />
      
      {/* Ambient glowing orbs */}
      <motion.div 
        animate={{ 
          x: [0, 50, 0], 
          y: [0, -30, 0],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[128px] pointer-events-none"
      />
      <motion.div 
        animate={{ 
          x: [0, -40, 0], 
          y: [0, 40, 0],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[128px] pointer-events-none"
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.05] mb-8 backdrop-blur-sm dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] shadow-[inset_0_1px_0_0_rgba(0,0,0,0.05)]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 dark:bg-neutral-400" />
          <span className="text-[10px] sm:text-xs font-mono tracking-widest text-neutral-600 dark:text-neutral-400 uppercase">Interactive Exhibition</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="font-display text-5xl sm:text-7xl md:text-8xl tracking-tight font-medium mb-6 text-neutral-900 dark:text-neutral-200 text-balance leading-[1.05] max-w-5xl"
        >
          The beauty of <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-600 via-neutral-400 to-neutral-500 dark:from-neutral-300 dark:via-neutral-500 dark:to-neutral-400">modern CSS.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-neutral-600 dark:text-neutral-500 text-base sm:text-xl/relaxed max-w-2xl mx-auto font-sans text-balance mb-12"
        >
          Explore the powerful visual capabilities of standard CSS presented through beautiful animated interactions and playgrounds.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onEnter}
          className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-black text-white dark:bg-white dark:text-black rounded-full font-medium text-sm sm:text-base transition-all hover:bg-neutral-800 dark:hover:bg-neutral-200 overflow-hidden"
        >
          <span className="relative z-10 font-sans font-semibold tracking-wide">Enter Exhibition</span>
          <ArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-neutral-800 to-black dark:from-white dark:via-neutral-100 dark:to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </motion.button>
      </main>

      {/* Footer minimal */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="relative z-10 p-6 flex justify-between items-center text-xs font-mono text-neutral-600 tracking-widest uppercase"
      >
        <span>Vol 1.0</span>
        <span>Aesthetic Rendering</span>
      </motion.footer>
    </div>
  );
}
