import { motion } from 'motion/react';
import { ShowcaseCard } from './ShowcaseCard';

// 1. Glassmorphism
export function Glassmorphism({ className = '' }: { className?: string }) {
  return (
    <ShowcaseCard
      title="Backdrop Filters"
      description="Visual effects applied to the area behind an element, enabling elegant frosted glass interfaces."
      className={className}
    >
      <motion.div
        animate={{ x: [-20, 20, -20], y: [-10, 15, -10] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute rounded-full w-48 h-48 bg-neutral-100/10 blur-2xl"
      />
      <motion.div
        animate={{ x: [20, -20, 20], y: [10, -15, 10] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute rounded-full w-56 h-56 bg-white/5 blur-2xl"
      />
      <div className="relative z-10 w-[60%] sm:w-64 h-32 sm:h-40 rounded-2xl backdrop-blur-xl bg-white/30 dark:bg-neutral-500/5 border border-white/20 dark:border-white/10 shadow-2xl flex items-center justify-center overflow-hidden group">
         <div className="absolute inset-0 bg-gradient-to-br from-white/40 dark:from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"/>
         <span className="font-mono text-neutral-500 dark:text-neutral-400 text-xs tracking-widest uppercase">glass</span>
      </div>
    </ShowcaseCard>
  );
}

// 2. Transforms3D
export function Transforms3D({ className = '' }: { className?: string }) {
  return (
    <ShowcaseCard
      title="3D Transforms"
      description="Manipulate the coordinate space of elements, allowing rotation and translation in 3D perspective."
      className={className}
    >
      <div className="w-full h-full flex items-center justify-center" style={{ perspective: '800px' }}>
        <motion.div
          animate={{ rotateX: [0, 15, 0, -15, 0], rotateY: [-20, 20, -20] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="w-32 h-40 rounded-2xl bg-gradient-to-tr from-neutral-100 to-white dark:from-neutral-900 dark:to-neutral-800 shadow-[0_20px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_40px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center p-4 border border-black/5 dark:border-white/10 relative"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            className="w-full h-full border border-black/5 dark:border-white/10 rounded-xl flex items-center justify-center bg-white/50 dark:bg-black/20 backdrop-blur-sm"
            style={{ transform: 'translateZ(20px)' }}
          >
            <div className="w-6 h-6 rounded-full bg-neutral-800/20 dark:bg-neutral-200/50 blur-[1px] shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_15px_rgba(255,255,255,0.2)]" />
          </div>
        </motion.div>
      </div>
    </ShowcaseCard>
  );
}

// 3. Typography
export function Typography({ className = '' }: { className?: string }) {
  return (
    <ShowcaseCard
      title="Text Styling"
      description="Gradients via background-clip, translucent text strokes, and dynamic text-shadows."
      className={className}
    >
      <div className="flex flex-col items-center justify-center w-full h-full -mt-8 sm:-mt-12 lg:-mt-16 space-y-6 sm:space-y-8 md:space-y-10">
          <div className="text-center group hover:scale-105 transition-transform duration-500 cursor-default">
           <h3 className="font-display text-4xl sm:text-5xl font-medium bg-clip-text text-transparent bg-gradient-to-r from-neutral-800 via-neutral-400 to-neutral-800 dark:from-neutral-200 dark:via-neutral-500 dark:to-neutral-200"
                style={{ backgroundSize: '200% auto', animation: 'gradientMove 8s linear infinite' }}>
             Clipped
           </h3>
         </div>
         <div className="text-center group hover:scale-105 transition-transform duration-500 cursor-default">
           <h3 className="font-display text-4xl sm:text-5xl font-medium text-transparent dark:[webkit-text-stroke:1px_rgba(255,255,255,0.4)] [webkit-text-stroke:1px_rgba(0,0,0,0.3)]">
             Outlined
           </h3>
         </div>
         <div className="text-center group hover:scale-105 transition-transform duration-500 cursor-default">
           <h3 className="font-display text-3xl sm:text-4xl text-neutral-500 dark:text-neutral-300 font-medium mix-blend-multiply dark:mix-blend-screen drop-shadow-[0_0_10px_rgba(0,0,0,0.2)] dark:drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
             Glowing
           </h3>
         </div>
      </div>
    </ShowcaseCard>
  );
}

// 4. Filters
export function Filters({ className = '' }: { className?: string }) {
  return (
     <ShowcaseCard
      title="Image Filters"
      description="Hardware-accelerated visual effects applied mathematically over background textures."
      className={className}
    >
      <motion.div
        className="w-full h-full absolute inset-0 bg-cover bg-center rounded-3xl overflow-hidden grayscale"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1605232815132-72c0c7a5225c?q=80&w=2670&auto=format&fit=crop)' }}
        animate={{
          filter: [
            'contrast(1) blur(0px) brightness(0.6)',
            'contrast(1.3) blur(2px) brightness(0.8)',
            'contrast(1) blur(0px) brightness(0.6)'
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      >
         <div className="absolute inset-0 bg-black/30 mix-blend-overlay" />
      </motion.div>
    </ShowcaseCard>
  );
}

// 5. ClipPath
export function ClipPath({ className = '' }: { className?: string }) {
  return (
    <ShowcaseCard
      title="Geometry Masks"
      description="Creating complex custom geometry and revealing underlying layers via clip-path."
      className={className}
    >
      <div className="absolute inset-0 overflow-hidden flex items-center justify-center">
         <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 10px 10px, rgba(255,255,255,0.2) 1px, transparent 0)', backgroundSize: '24px 24px' }} />

         <motion.div
            className="w-32 h-32 bg-gradient-to-tr from-neutral-200 to-neutral-400 relative z-10"
            animate={{
              clipPath: [
                'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)', // Diamond
                'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',  // Square
                'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)',  // Trapezoid
                'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)', // Diamond
              ]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
         />
      </div>
    </ShowcaseCard>
  )
}

// 6. BlendModes
export function BlendModes({ className = '' }: { className?: string }) {
  return (
    <ShowcaseCard
      title="Blend Modes"
      description="Controlling how background and foreground colors intersect and blend mathematically."
      className={className}
    >
      <div className="absolute inset-0 bg-neutral-100 dark:bg-neutral-900 isolate flex flex-col items-center justify-center overflow-hidden">
        <div className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center mix-blend-multiply dark:mix-blend-screen">
          <motion.div
            animate={{ x: [-10, 10, -10], y: [-5, 5, -5] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 sm:top-2 left-2 sm:left-6 w-20 h-20 sm:w-24 sm:h-24 bg-white/40 rounded-full mix-blend-screen blur-xl"
          />
          <motion.div
            animate={{ x: [10, -10, 10], y: [-5, 5, -5] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 sm:top-2 right-0 sm:right-4 w-20 h-20 sm:w-24 sm:h-24 bg-neutral-500/50 rounded-full mix-blend-screen blur-lg"
          />
          <motion.div
            animate={{ x: [0, 0, 0], y: [10, -10, 10] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-2 sm:bottom-4 left-6 sm:left-10 w-20 h-20 sm:w-24 sm:h-24 bg-neutral-700/60 rounded-full mix-blend-screen blur-xl"
          />
        </div>
      </div>
    </ShowcaseCard>
  )
}

// 7. Shadows
export function Shadows({ className = '' }: { className?: string }) {
  return (
    <ShowcaseCard
        title="Depth & Neumorphism"
        description="Using multiple layered box-shadows to sculpt dimension and establish visual elevation."
        className={className}
    >
      <div className="w-full h-full flex items-center justify-center absolute inset-0 z-0">
         <motion.div
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-neutral-100 dark:bg-[#0a0a0a] border border-black/[0.03] dark:border-white/[0.03] flex flex-col items-center justify-center"
            animate={{
               boxShadow: [
                 "0px 0px 0px rgba(0,0,0,0)",
                 "0px 20px 40px -10px rgba(0,0,0,0.2), inset 0px 1px 0px 0px rgba(255,255,255,0.5)",
                 "0px 0px 0px rgba(0,0,0,0)"
               ]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
         >
            <div className="w-10 h-10 rounded-full border border-black/5 dark:border-white/5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] overflow-hidden flex items-center justify-center bg-neutral-100 dark:bg-[#0a0a0a]">
                <motion.div
                   className="w-3 h-3 rounded-full bg-neutral-400"
                   animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.8, 0.3], boxShadow: ["0px 0px 0px rgba(255,255,255,0)", "0px 0px 10px rgba(255,255,255,0.3)", "0px 0px 0px rgba(255,255,255,0)"] }}
                   transition={{ duration: 3, repeat: Infinity }}
                />
            </div>
         </motion.div>
      </div>
    </ShowcaseCard>
  )
}

// 8. Gradients
export function Gradients({ className = '' }: { className?: string }) {
   return (
      <ShowcaseCard
        title="Conic Gradients"
        description="Sweep gradients radially around a central point, generating complex rotating color wheels."
        className={className}
      >
       <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
           <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[180%] h-[180%] blur-3xl opacity-30 pointer-events-none"
              style={{ background: 'conic-gradient(from 0deg, transparent, #52525b, #a1a1aa, #52525b, transparent)' }}
           />
           <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border border-white/10 absolute shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden"
              style={{ background: 'conic-gradient(from 0deg, transparent, rgba(255,255,255,0.1), rgba(255,255,255,0.3), rgba(255,255,255,0.1), transparent)' }}
           >
             <div className="absolute inset-px bg-white dark:bg-[#0a0a0a] rounded-full flex items-center justify-center">
                <span className="font-mono text-[10px] text-neutral-500 font-medium tracking-widest uppercase">Rotate</span>
             </div>
           </motion.div>
       </div>
      </ShowcaseCard>
   )
}
