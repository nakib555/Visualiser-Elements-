import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language: string;
  title?: string;
  tabs?: { label: string; language: string; code: string }[];
}

export function CodeBlock({ code, language, title, tabs }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  const activeCode = tabs ? tabs[activeTab].code : code;
  const activeLanguage = tabs ? tabs[activeTab].language : language;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {title && <h3 className="text-2xl font-display font-medium text-neutral-900 dark:text-neutral-100">{title}</h3>}
      
      <div className="relative flex flex-col bg-[#0d0d12] border border-black/10 dark:border-white/[0.08] rounded-2xl overflow-hidden shadow-xl">
        {/* Top Bar with Tabs and Copy Button */}
        <div className="flex items-center justify-between px-3 pt-3 pb-2 border-b border-white/[0.08] bg-[#121217]">
          <div className="flex items-center gap-1">
             {tabs ? (
               tabs.map((tab, idx) => (
                 <button
                   key={idx}
                   onClick={() => setActiveTab(idx)}
                   className={`px-3 py-1.5 rounded-lg text-xs font-sans font-medium transition-colors flex items-center gap-2 ${
                     activeTab === idx 
                       ? 'bg-white/10 text-white' 
                       : 'text-neutral-500 hover:text-neutral-300 hover:bg-white/5'
                   }`}
                 >
                   <span className="uppercase text-[10px] font-bold text-[#c4b5fd] bg-white/5 px-1.5 rounded disabled">{tab.language}</span>
                   {tab.label}
                 </button>
               ))
            ) : (
               <div className="px-3 py-1.5 rounded-lg text-xs font-sans font-medium bg-white/10 text-white flex items-center gap-2">
                 <span className="uppercase text-[10px] font-bold text-[#c4b5fd] bg-white/5 px-1.5 rounded disabled">{activeLanguage}</span>
                 Code
               </div>
            )}
          </div>
          
          <button 
            onClick={handleCopy}
            className="p-2 text-neutral-500 hover:text-white hover:bg-white/10 rounded-lg transition-colors border border-transparent hover:border-white/10 mr-1"
          >
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* Code Content Area */}
        <div className="p-4 overflow-x-auto">
          <SyntaxHighlighter
            language={activeLanguage}
            style={vscDarkPlus}
            customStyle={{
              margin: 0,
              padding: 0,
              background: 'transparent',
              fontSize: '14px',
              lineHeight: '1.6',
              fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
            }}
            showLineNumbers={true}
            lineNumberStyle={{
              minWidth: '2.5em',
              paddingRight: '1em',
              color: '#3f3f46', 
              textAlign: 'right',
              userSelect: 'none'
            }}
            wrapLines={true}
          >
            {activeCode}
          </SyntaxHighlighter>
        </div>
      </div>
    </div>
  );
}
