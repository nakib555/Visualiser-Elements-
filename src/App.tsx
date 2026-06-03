import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { FeatureId } from './types';
import { Overview } from './components/Overview';
import { Playground } from './components/Playground';
import { LandingPage } from './components/LandingPage';
import { Menu } from 'lucide-react';

type AppView = 'landing' | 'overview' | FeatureId;

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (currentView === 'landing') {
    return <LandingPage onEnter={() => setCurrentView('overview')} />;
  }

  return (
    <div className="flex h-[100dvh] bg-neutral-50 dark:bg-[#0a0a0a] text-neutral-900 dark:text-neutral-50 font-sans selection:bg-neutral-200 dark:selection:bg-neutral-800 overflow-hidden relative">
      <Sidebar 
        activeFeature={currentView === 'overview' ? null : (currentView as FeatureId)} 
        onSelectFeature={(id) => setCurrentView(id || 'overview')}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 border-b border-neutral-200 dark:border-white/[0.05] bg-neutral-50/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md z-30 absolute top-0 inset-x-0">
          <div className="font-display font-medium text-neutral-900 dark:text-neutral-200">
            {currentView === 'overview' ? 'Overview' : 'Playground'}
          </div>
          <button 
            className="p-2 rounded-lg bg-black/5 dark:bg-white/[0.05] border border-black/10 dark:border-white/10"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
          </button>
        </header>

        <main className="flex-1 overflow-y-auto w-full pt-[73px] md:pt-0">
          {currentView === 'overview' ? (
            <Overview onSelectFeature={setCurrentView} />
          ) : (
            <Playground featureId={currentView as FeatureId} />
          )}
        </main>
      </div>
    </div>
  );
}
