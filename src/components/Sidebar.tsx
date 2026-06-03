import React from 'react';
import { LayoutGrid, Moon, Sun } from 'lucide-react';
import { FeatureId, FEATURES } from '../types';
import { useTheme } from '../hooks/useTheme';

interface SidebarProps {
  activeFeature: FeatureId | null;
  onSelectFeature: (id: FeatureId | null) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function Sidebar({ activeFeature, onSelectFeature, isOpen, setIsOpen }: SidebarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:relative top-0 left-0 z-50 h-[100dvh] w-64 md:w-64 shrink-0 bg-white dark:bg-[#0a0a0a] border-r border-neutral-200 dark:border-white/[0.05] flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => {
              onSelectFeature(null);
              setIsOpen(false);
            }}
          >
            <div className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 flex items-center justify-center group-hover:border-neutral-300 dark:group-hover:border-white/20 transition-colors">
              <LayoutGrid className="w-4 h-4 text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-800 dark:group-hover:text-neutral-200 transition-colors" />
            </div>
            <span className="font-display font-medium text-neutral-900 dark:text-neutral-200 group-hover:text-black dark:group-hover:text-white transition-colors">
              Overview
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-6">
          <div className="text-[10px] uppercase tracking-widest text-neutral-500 font-mono mb-4 px-2">
            Capabilities
          </div>
          <nav className="flex flex-col gap-1">
            {FEATURES.map((feature) => (
              <button
                key={feature.id}
                onClick={() => {
                  onSelectFeature(feature.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition-all duration-200 flex flex-col ${
                  activeFeature === feature.id
                    ? 'bg-neutral-100 dark:bg-white/10 text-neutral-900 dark:text-white'
                    : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-white/[0.05] hover:text-neutral-800 dark:hover:text-neutral-200'
                }`}
              >
                <span className="font-medium text-sm">{feature.title}</span>
                <span className="text-[10px] mt-0.5 opacity-60 truncate">
                  {feature.description}
                </span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-neutral-200 dark:border-white/[0.05]">
          <button 
             onClick={toggleTheme}
             className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/[0.05] hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors"
          >
             <span className="font-medium text-sm">Theme</span>
             {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </aside>
    </>
  );
}
