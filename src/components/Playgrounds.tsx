import React, { useState } from 'react';
import { FeatureId } from '../types';
import { ControlSlider, ControlSelect, ControlColor, ControlToggle } from './PlaygroundControls';
import { motion } from 'motion/react';
import { RotateCcw, Copy, Check } from 'lucide-react';
import { CodeBlock } from './CodeBlock';

function PlaygroundLayout({ 
  children, 
  controls, 
  title, 
  generatedCode,
  onReset 
}: { 
  children: React.ReactNode, 
  controls: React.ReactNode, 
  title: string,
  generatedCode?: string,
  onReset?: () => void
}) {
  return (
    <div className="flex flex-col lg:flex-row w-full h-full divide-y lg:divide-y-0 lg:divide-x divide-neutral-200 dark:divide-white/[0.05]">
      {/* Visual Canvas */}
      <div className="flex-1 relative flex flex-col min-h-[400px] lg:min-h-0 bg-neutral-50 dark:bg-[#0a0a0a] overflow-hidden rounded-t-[2rem] lg:rounded-tr-none lg:rounded-l-[2rem]">
         <div className="absolute top-6 left-6 z-20">
           <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/50 dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.05] backdrop-blur-md shadow-sm">
             <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 dark:bg-neutral-400" />
             <span className="text-[10px] sm:text-xs font-mono tracking-widest text-neutral-600 dark:text-neutral-400 uppercase">{title}</span>
           </div>
         </div>
         {children}
      </div>

      {/* Control Panel */}
      <div className="w-full lg:w-96 bg-white dark:bg-neutral-950 p-6 sm:p-8 flex flex-col gap-6 overflow-y-auto rounded-b-[2rem] lg:rounded-bl-none lg:rounded-r-[2rem]">
         <div className="flex items-start justify-between">
            <div>
              <h3 className="font-display text-lg font-medium text-neutral-900 dark:text-neutral-200 mb-1">Configuration</h3>
              <p className="text-xs text-neutral-500 font-sans">Tweak parameters below.</p>
            </div>
            {onReset && (
              <button 
                onClick={onReset} 
                className="p-2 -mr-2 -mt-1 rounded-lg hover:bg-neutral-100 dark:hover:bg-white/[0.05] text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors" 
                title="Reset to defaults"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
         </div>
         <div className="border-t border-neutral-200 dark:border-white/[0.05] pt-6 flex-1 flex flex-col gap-1">
            {controls}
         </div>
         
         {generatedCode && (
           <div className="mt-2 shrink-0">
             <CodeBlock code={generatedCode} language="css" />
           </div>
         )}
      </div>
    </div>
  );
}

// ---------------------------------------------
// Playgrounds
// ---------------------------------------------

function GlassmorphismPG() {
  const [blur, setBlur] = useState(16);
  const [opacity, setOpacity] = useState(10);
  const [color, setColor] = useState('#ffffff');

  // Convert hex to rgb for rgba usage
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '255, 255, 255';
  };

  const handleReset = () => {
    setBlur(16);
    setOpacity(10);
    setColor('#ffffff');
  };

  const generatedCode = `backdrop-filter: blur(${blur}px);
-webkit-backdrop-filter: blur(${blur}px);
background-color: rgba(${hexToRgb(color)}, ${opacity / 100});`;

  return (
    <PlaygroundLayout
      title="Background Blur"
      onReset={handleReset}
      generatedCode={generatedCode}
      controls={
        <>
          <ControlSlider label="Blur Radius" value={blur} min={0} max={64} onChange={setBlur} unit="px" />
          <ControlSlider label="Background Opacity" value={opacity} min={0} max={100} onChange={setOpacity} unit="%" />
          <ControlColor label="Base Color" value={color} onChange={setColor} />
        </>
      }
    >
      <div className="absolute inset-0 flex items-center justify-center isolate">
         {/* Background objects that get blurred */}
         <motion.div animate={{ x: [-40, 40, -40], y: [-20, 30, -20] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} className="absolute rounded-full w-48 h-48 bg-cyan-500/80 blur-2xl z-0" />
         <motion.div animate={{ x: [40, -40, 40], y: [20, -30, 20] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} className="absolute rounded-full w-56 h-56 bg-fuchsia-500/80 blur-2xl z-0" />
         
         <div 
           className="relative z-10 w-80 h-48 rounded-[2rem] border border-white/20 shadow-2xl flex flex-col items-center justify-center overflow-hidden transition-all duration-200"
           style={{ 
             backdropFilter: `blur(${blur}px)`,
             WebkitBackdropFilter: `blur(${blur}px)`,
             backgroundColor: `rgba(${hexToRgb(color)}, ${opacity / 100})`
           }}
         >
           <span className="font-mono text-white/80 text-sm tracking-widest uppercase">Frosted Glass</span>
           <span className="font-mono text-white/50 text-[10px] tracking-widest mt-2">{`blur(${blur}px)`}</span>
         </div>
      </div>
    </PlaygroundLayout>
  )
}

function TransformsPG() {
  const [rotateX, setRotateX] = useState(25);
  const [rotateY, setRotateY] = useState(-25);
  const [rotateZ, setRotateZ] = useState(0);
  const [perspective, setPerspective] = useState(800);
  const [scale, setScale] = useState(1);

  const handleReset = () => {
    setRotateX(25); setRotateY(-25); setRotateZ(0); setPerspective(800); setScale(1);
  };

  const generatedCode = `transform: rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale});\ntransform-style: preserve-3d;`;

  return (
    <PlaygroundLayout
      title="3D Transforms"
      onReset={handleReset}
      generatedCode={generatedCode}
      controls={
        <>
          <ControlSlider label="Perspective" value={perspective} min={200} max={2000} onChange={setPerspective} unit="px" />
          <ControlSlider label="Rotate X" value={rotateX} min={-180} max={180} onChange={setRotateX} unit="deg" />
          <ControlSlider label="Rotate Y" value={rotateY} min={-180} max={180} onChange={setRotateY} unit="deg" />
          <ControlSlider label="Rotate Z" value={rotateZ} min={-180} max={180} onChange={setRotateZ} unit="deg" />
          <ControlSlider label="Scale" value={scale} min={0.5} max={2} step={0.1} onChange={setScale} />
        </>
      }
    >
      <div className="absolute inset-0 flex items-center justify-center p-8 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-200 dark:from-neutral-800 to-neutral-50 dark:to-[#0a0a0a]">
        <div style={{ perspective: `${perspective}px` }} className="w-full h-full flex items-center justify-center">
          <div
            className="w-48 h-64 rounded-3xl bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-[0_20px_40px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center p-4 border border-white/30 relative transition-transform duration-75"
            style={{ 
              transformStyle: 'preserve-3d',
              transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`
            }}
          >
            <div
              className="w-full h-full border-2 border-white/20 rounded-2xl flex items-center justify-center bg-black/10 backdrop-blur-sm"
              style={{ transform: 'translateZ(40px)' }}
            >
               <span className="font-mono text-white/80 text-xs tracking-widest uppercase filter drop-shadow-md">Floating</span>
            </div>
          </div>
        </div>
      </div>
    </PlaygroundLayout>
  )
}

function TypographyPG() {
  const [fontSize, setFontSize] = useState(64);
  const [letterSpacing, setLetterSpacing] = useState(2);
  const [blur, setBlur] = useState(0);
  const [mode, setMode] = useState('gradient');

  const handleReset = () => {
    setFontSize(64); setLetterSpacing(2); setBlur(0); setMode('gradient');
  };

  const generatedCode = mode === 'gradient'
    ? `background: linear-gradient(...);\n-webkit-background-clip: text;\ncolor: transparent;\nfont-size: ${fontSize}px;\nletter-spacing: ${letterSpacing}px;\nfilter: blur(${blur}px);`
    : mode === 'stroke'
    ? `-webkit-text-stroke: 1.5px currentColor;\ncolor: transparent;\nfont-size: ${fontSize}px;\nletter-spacing: ${letterSpacing}px;\nfilter: blur(${blur}px);`
    : `text-shadow: 0 0 ${20 + blur * 2}px rgba(52,211,153,0.8);\nmix-blend-mode: screen;\ncolor: #34d399;\nfont-size: ${fontSize}px;\nletter-spacing: ${letterSpacing}px;`;


  return (
    <PlaygroundLayout
      title="Dynamic Text"
      onReset={handleReset}
      generatedCode={generatedCode}
      controls={
        <>
          <ControlSelect 
            label="Effect Type" 
            value={mode} 
            onChange={setMode} 
            options={[
              { label: 'Gradient Clip', value: 'gradient' },
              { label: 'Stroke/Outline', value: 'stroke' },
              { label: 'Neon Glow', value: 'glow' }
            ]} 
          />
          <ControlSlider label="Font Size" value={fontSize} min={24} max={120} onChange={setFontSize} unit="px" />
          <ControlSlider label="Letter Spacing" value={letterSpacing} min={-5} max={20} onChange={setLetterSpacing} unit="px" />
          <ControlSlider label="Blur Filter" value={blur} min={0} max={20} step={0.5} onChange={setBlur} unit="px" />
        </>
      }
    >
      <div className="absolute inset-0 flex items-center justify-center p-8 bg-neutral-50 dark:bg-[#0a0a0a]">
         <div className="text-center transition-all duration-300">
           {mode === 'gradient' && (
             <h3 className="font-display font-medium bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400"
                  style={{ fontSize, letterSpacing, filter: `blur(${blur}px)`, backgroundSize: '200% auto', animation: 'gradientMove 5s linear infinite' }}>
               Typography
             </h3>
           )}
           {mode === 'stroke' && (
             <h3 className="font-display font-bold text-transparent"
                  style={{ fontSize, letterSpacing, filter: `blur(${blur}px)`, WebkitTextStroke: '1.5px currentColor' }}
                  className="text-neutral-800 dark:text-transparent dark:[webkit-text-stroke:1.5px_rgba(255,255,255,0.8)] [webkit-text-stroke:1.5px_rgba(0,0,0,0.8)] font-display font-bold"
                  >
               Typography
             </h3>
           )}
           {mode === 'glow' && (
             <h3 className="font-display font-medium text-emerald-400 mix-blend-screen"
                  style={{ fontSize, letterSpacing, textShadow: `0 0 ${20 + blur * 2}px rgba(52,211,153,0.8)` }}>
               Typography
             </h3>
           )}
         </div>
      </div>
    </PlaygroundLayout>
  )
}

function FiltersPG() {
  const [blur, setBlur] = useState(0);
  const [brightness, setBrightness] = useState(1);
  const [contrast, setContrast] = useState(1);
  const [grayscale, setGrayscale] = useState(0);
  const [sepia, setSepia] = useState(0);
  const [hueRotate, setHueRotate] = useState(0);

  const handleReset = () => {
    setBlur(0); setBrightness(1); setContrast(1); setGrayscale(0); setSepia(0); setHueRotate(0);
  };

  const generatedCode = `filter: blur(${blur}px) brightness(${brightness}) contrast(${contrast}) grayscale(${grayscale}%) sepia(${sepia}%) hue-rotate(${hueRotate}deg);`;

  return (
     <PlaygroundLayout
      title="Image Filters"
      onReset={handleReset}
      generatedCode={generatedCode}
      controls={
        <>
          <ControlSlider label="Blur" value={blur} min={0} max={20} onChange={setBlur} unit="px" />
          <ControlSlider label="Brightness" value={brightness} min={0} max={2} step={0.1} onChange={setBrightness} />
          <ControlSlider label="Contrast" value={contrast} min={0} max={2} step={0.1} onChange={setContrast} />
          <ControlSlider label="Grayscale" value={grayscale} min={0} max={100} onChange={setGrayscale} unit="%" />
          <ControlSlider label="Sepia" value={sepia} min={0} max={100} onChange={setSepia} unit="%" />
          <ControlSlider label="Hue Rotate" value={hueRotate} min={0} max={360} onChange={setHueRotate} unit="deg" />
        </>
      }
    >
      <div className="absolute inset-8 rounded-3xl overflow-hidden flex items-center justify-center">
        <img 
          src="https://images.unsplash.com/photo-1605232815132-72c0c7a5225c?q=80&w=2670&auto=format&fit=crop"
          alt="Abstract Architecture"
          className="w-full h-full object-cover"
          style={{
            filter: `blur(${blur}px) brightness(${brightness}) contrast(${contrast}) grayscale(${grayscale}%) sepia(${sepia}%) hue-rotate(${hueRotate}deg)`
          }}
        />
      </div>
    </PlaygroundLayout>
  )
}

function ClipPathPG() {
  const [shape, setShape] = useState('circle');
  const [size, setSize] = useState(50);
  
  const getClipPath = () => {
    switch (shape) {
      case 'circle': return `circle(${size}% at 50% 50%)`;
      case 'ellipse': return `ellipse(${size}% ${size/1.5}% at 50% 50%)`;
      case 'triangle': return `polygon(50% ${100 - size}%, ${size}% 100%, ${100 - size}% 100%)`;
      case 'polygon': return `polygon(${50 - size/2}% ${50 - size/2}%, ${50 + size/2}% ${50 - size/2}%, ${50 + size/2}% ${50 + size/2}%, ${50 - size/2}% ${50 + size/2}%)`;
      case 'star': return `polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)`;
      default: return 'none';
    }
  };

  const handleReset = () => {
    setShape('circle'); setSize(50);
  };

  return (
    <PlaygroundLayout
      title="Geometry Masks"
      onReset={handleReset}
      generatedCode={`clip-path: ${getClipPath()};`}
      controls={
        <>
          <ControlSelect 
            label="Shape" 
            value={shape} 
            onChange={setShape} 
            options={[
              { label: 'Circle', value: 'circle' },
              { label: 'Ellipse', value: 'ellipse' },
              { label: 'Triangle', value: 'triangle' },
              { label: 'Square', value: 'polygon' },
              { label: 'Star (Fixed)', value: 'star' }
            ]} 
          />
          <ControlSlider label="Scale" value={size} min={10} max={100} onChange={setSize} unit="%" />
        </>
      }
    >
      <div className="absolute inset-0 flex items-center justify-center p-12 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-200 dark:from-neutral-800 to-neutral-50 dark:to-[#0a0a0a]">
        <div className="w-[300px] h-[300px] flex items-center justify-center relative bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/5 rounded-3xl overflow-hidden shadow-inner">
           <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 10px 10px, rgba(255,255,255,0.4) 1px, transparent 0)', backgroundSize: '20px 20px' }} />
           
           <div 
             className="absolute inset-4 bg-gradient-to-tr from-pink-500 to-orange-400 transition-all duration-300 ease-out"
             style={{ clipPath: getClipPath() }}
           >
             <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" className="w-full h-full object-cover mix-blend-overlay opacity-50" alt="Texture"/>
           </div>
        </div>
      </div>
    </PlaygroundLayout>
  )
}

function BlendModesPG() {
  const [blendMode, setBlendMode] = useState('screen');
  const [bgColor, setBgColor] = useState(document.documentElement.classList.contains('dark') ? '#0a0a0a' : '#f5f5f5');
  const [distance, setDistance] = useState(25);

  const handleReset = () => {
    setBlendMode('screen');
    setBgColor(document.documentElement.classList.contains('dark') ? '#0a0a0a' : '#f5f5f5');
    setDistance(25);
  };

  const generatedCode = `/* On the child elements (circles) */\nmix-blend-mode: ${blendMode};\n\n/* On the parent container */\nbackground-color: ${bgColor};\nisolation: isolate;`;

  return (
    <PlaygroundLayout
      title="Color Blending"
      onReset={handleReset}
      generatedCode={generatedCode}
      controls={
        <>
          <ControlSelect 
            label="Mix Blend Mode" 
            value={blendMode} 
            onChange={setBlendMode} 
            options={[
              { label: 'Screen', value: 'screen' },
              { label: 'Multiply', value: 'multiply' },
              { label: 'Overlay', value: 'overlay' },
              { label: 'Color Dodge', value: 'color-dodge' },
              { label: 'Difference', value: 'difference' },
              { label: 'Exclusion', value: 'exclusion' }
            ]} 
          />
          <ControlSlider label="Intersection Distance" value={distance} min={0} max={60} onChange={setDistance} unit="px" />
          <ControlColor label="Background Color" value={bgColor} onChange={setBgColor} />
        </>
      }
    >
      <div 
         className="absolute inset-0 flex items-center justify-center isolate"
         style={{ backgroundColor: bgColor }}
      >
        <div className="relative w-64 h-64 flex items-center justify-center transition-all duration-300">
           <div 
              className="absolute w-32 h-32 rounded-full bg-cyan-400 transition-all duration-300"
              style={{ mixBlendMode: blendMode as any, transform: `translate(-${distance}px, -${distance/2}px)` }}
           />
           <div 
              className="absolute w-32 h-32 rounded-full bg-fuchsia-400 transition-all duration-300"
              style={{ mixBlendMode: blendMode as any, transform: `translate(${distance}px, -${distance/2}px)` }}
           />
           <div 
              className="absolute w-32 h-32 rounded-full bg-yellow-400 transition-all duration-300"
              style={{ mixBlendMode: blendMode as any, transform: `translate(0px, ${distance}px)` }}
           />
        </div>
      </div>
    </PlaygroundLayout>
  )
}

function ShadowsPG() {
  const [offsetY, setOffsetY] = useState(20);
  const [blur, setBlur] = useState(40);
  const [spread, setSpread] = useState(-10);
  const [opacity, setOpacity] = useState(100);
  const [color, setColor] = useState('#000000');
  const [inset, setInset] = useState(false);

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '0, 0, 0';
  };

  const shadowString = `${inset ? 'inset ' : ''}0px ${offsetY}px ${blur}px ${spread}px rgba(${hexToRgb(color)}, ${opacity / 100})`;

  const handleReset = () => {
    setOffsetY(20); setBlur(40); setSpread(-10); setOpacity(100); setColor('#000000'); setInset(false);
  };

  return (
    <PlaygroundLayout
      title="Depth & Neumorphism"
      onReset={handleReset}
      generatedCode={`box-shadow: ${shadowString};`}
      controls={
        <>
          <ControlSlider label="Offset Y" value={offsetY} min={-50} max={50} onChange={setOffsetY} unit="px" />
          <ControlSlider label="Blur Radius" value={blur} min={0} max={100} onChange={setBlur} unit="px" />
          <ControlSlider label="Spread" value={spread} min={-30} max={30} onChange={setSpread} unit="px" />
          <ControlSlider label="Opacity" value={opacity} min={0} max={100} onChange={setOpacity} unit="%" />
          <ControlColor label="Shadow Color" value={color} onChange={setColor} />
          <ControlToggle label="Inset Shadow" checked={inset} onChange={setInset} />
        </>
      }
    >
      <div className="absolute inset-0 flex items-center justify-center p-12 bg-neutral-50 dark:bg-[#0a0a0a]">
         <div 
           className="w-48 h-48 rounded-[2rem] bg-neutral-100 dark:bg-[#0a0a0a] border border-black/[0.05] dark:border-white/[0.02] flex items-center justify-center transition-all duration-300"
           style={{ boxShadow: shadowString }}
         >
            <div className="w-16 h-16 rounded-full border border-black/5 dark:border-white/5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] bg-neutral-100 dark:bg-[#0a0a0a]" />
         </div>
      </div>
    </PlaygroundLayout>
  )
}

function GradientsPG() {
  const [angle, setAngle] = useState(0);
  const [color1, setColor1] = useState('#6366f1'); // Indigo
  const [color2, setColor2] = useState('#ec4899'); // Pink
  const [color3, setColor3] = useState('#fcd34d'); // Yellow
  const [type, setType] = useState('linear');

  const getBackground = () => {
     if (type === 'conic') return `conic-gradient(from ${angle}deg, ${color1}, ${color2}, ${color3}, ${color1})`;
     if (type === 'radial') return `radial-gradient(circle at center, ${color1}, ${color2}, ${color3})`;
     return `linear-gradient(${angle}deg, ${color1}, ${color2}, ${color3})`;
  };

  const handleReset = () => {
     setAngle(0); setColor1('#6366f1'); setColor2('#ec4899'); setColor3('#fcd34d'); setType('linear');
  };

  return (
    <PlaygroundLayout
      title="Advanced Gradients"
      onReset={handleReset}
      generatedCode={`background: ${getBackground()};`}
      controls={
        <>
          <ControlSelect 
            label="Gradient Type" 
            value={type} 
            onChange={setType} 
            options={[
              { label: 'Linear', value: 'linear' },
              { label: 'Radial', value: 'radial' },
              { label: 'Conic', value: 'conic' }
            ]} 
          />
          {type !== 'radial' && (
            <ControlSlider label="Angle" value={angle} min={0} max={360} onChange={setAngle} unit="deg" />
          )}
          <ControlColor label="Color 1" value={color1} onChange={setColor1} />
          <ControlColor label="Color 2" value={color2} onChange={setColor2} />
          <ControlColor label="Color 3" value={color3} onChange={setColor3} />
        </>
      }
    >
      <div className="absolute inset-0 flex items-center justify-center p-12 bg-neutral-50 dark:bg-[#0a0a0a] overflow-hidden">
        {/* Animated backdrop glow */}
        <div 
           className="absolute w-[200%] h-[200%] opacity-20 blur-3xl pointer-events-none transition-all duration-300"
           style={{ background: getBackground() }}
        />
        
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full sm:rounded-[3rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.2)] dark:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] border-4 border-white dark:border-[#0a0a0a] overflow-hidden">
           <div 
             className="w-full h-full transition-all duration-300"
             style={{ background: getBackground() }}
           />
           {/* Inner glass overlay to make it look nicer */}
           <div className="absolute inset-0 shadow-[inset_0_4px_20px_rgba(255,255,255,0.4)] rounded-full sm:rounded-[3rem] pointer-events-none" />
           <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none rounded-full sm:rounded-[3rem]" />
        </div>
      </div>
    </PlaygroundLayout>
  )
}

export function Playgrounds({ featureId }: { featureId: FeatureId }) {
  switch (featureId) {
    case 'glassmorphism': return <GlassmorphismPG />;
    case 'transforms': return <TransformsPG />;
    case 'typography': return <TypographyPG />;
    case 'filters': return <FiltersPG />;
    case 'clip-path': return <ClipPathPG />;
    case 'blend-modes': return <BlendModesPG />;
    case 'shadows': return <ShadowsPG />;
    case 'gradients': return <GradientsPG />;
    default: return <div className="text-white p-8">Feature not found</div>;
  }
}
