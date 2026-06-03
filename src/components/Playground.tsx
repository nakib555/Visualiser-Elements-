import React from 'react';
import { FeatureId, FEATURES } from '../types';
import { Playgrounds } from './Playgrounds';
import { Info, Code2, Globe } from 'lucide-react';
import { CodeBlock } from './CodeBlock';

interface PlaygroundProps {
  featureId: FeatureId;
}

export function Playground({ featureId }: PlaygroundProps) {
  const feature = FEATURES.find(f => f.id === featureId);

  if (!feature) return null;

  return (
    <div className="min-h-full flex flex-col relative w-full">
      <div className="absolute inset-0 opacity-[0.03] z-0 pointer-events-none bg-noise fixed" />
      
      <div className="flex-1 flex flex-col w-full max-w-7xl mx-auto p-4 sm:p-6 md:p-8 gap-8 relative z-10 lg:pb-32">
        {/* Header Section */}
        <header className="mb-4">
          <h1 className="text-3xl sm:text-5xl font-display font-medium text-neutral-900 dark:text-neutral-50 mb-4">{feature.title}</h1>
          <p className="text-neutral-600 dark:text-neutral-400 text-lg sm:text-xl max-w-4xl leading-relaxed text-balance">{feature.longDescription || feature.description}</p>
        </header>
        
        {/* Playground area */}
        <div className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/[0.05] rounded-[2rem] flex flex-col relative overflow-hidden h-auto min-h-[500px] lg:min-h-0 lg:h-[600px] shrink-0">
           <Playgrounds featureId={featureId} />
        </div>

        {/* Source Codes */}
        <div className="mt-8">
           <CodeBlock 
              code={feature.codeExample}
              language="css"
              tabs={[
                { label: 'Example Usage', language: 'tsx', code: `// In your React Component\nimport React from 'react';\n\nexport function ${feature.id.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('')}Component() {\n  return (\n    <div className="${feature.id}-container">\n      {/* Visual content here */}\n    </div>\n  );\n}` },
                { label: 'Styles', language: 'css', code: feature.codeExample }
              ]}
           />
        </div>

        {/* Details area */}
        <div className="flex flex-col lg:flex-row gap-6 mt-4">
          {/* Browser Support & Info */}
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 flex-1 shadow-sm">
             <div className="flex items-center gap-3 mb-6">
               <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-white/5 text-neutral-600 dark:text-neutral-400">
                 <Globe className="w-5 h-5 flex-shrink-0" />
               </div>
               <h3 className="text-xl font-display font-medium text-neutral-900 dark:text-neutral-100">Browser Support</h3>
             </div>
             <p className="text-neutral-600 dark:text-neutral-400 mb-6 text-sm">{feature.browserSupport}</p>
             <div className="flex flex-wrap gap-2">
               {feature.browsers?.map(browser => (
                 <span key={browser.name} className="px-3 py-1.5 rounded-full text-xs font-medium bg-green-100/50 dark:bg-green-500/10 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-500/20 flex items-center gap-2">
                   <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                   {browser.name} {browser.version}+
                 </span>
               ))}
             </div>
          </div>

          {/* Pro Tips */}
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 flex-[1.5] shadow-sm">
             <div className="flex items-center gap-3 mb-6">
               <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-white/5 text-neutral-600 dark:text-neutral-400">
                 <Info className="w-5 h-5 flex-shrink-0" />
               </div>
               <h3 className="text-xl font-display font-medium text-neutral-900 dark:text-neutral-100">Pro Tips</h3>
             </div>
             <ul className="space-y-4">
               {feature.tips?.map((tip, idx) => (
                 <li key={idx} className="flex gap-3 text-neutral-600 dark:text-neutral-400 items-start">
                   <span className="text-emerald-500 mt-1 flex-shrink-0">•</span>
                   <span className="text-sm leading-relaxed text-balance">{tip}</span>
                 </li>
               ))}
             </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
