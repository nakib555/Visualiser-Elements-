export type FeatureId = 
  | 'glassmorphism' 
  | 'transforms' 
  | 'typography' 
  | 'filters' 
  | 'clip-path' 
  | 'blend-modes' 
  | 'shadows' 
  | 'gradients';

export interface CSSFeature {
  id: FeatureId;
  title: string;
  description: string;
  longDescription: string;
  codeExample: string;
  browserSupport: string;
  browsers: { name: string; version: string }[];
  tips: string[];
}

export const FEATURES: CSSFeature[] = [
  { 
    id: 'glassmorphism', 
    title: 'Backdrop Filters', 
    description: 'Frosted glass effects using background blur and opacity.',
    longDescription: 'Backdrop filters allow you to apply graphical effects such as blurring or color shifting to the area behind an element. Because it applies to everything behind the element, to see the effect you must make the element or its background at least partially transparent.',
    codeExample: `.glass-panel {\n  background: rgba(255, 255, 255, 0.1);\n  backdrop-filter: blur(16px);\n  -webkit-backdrop-filter: blur(16px);\n  border: 1px solid rgba(255, 255, 255, 0.2);\n}`,
    browserSupport: 'Widely supported in modern browsers. Requires -webkit- prefix for Safari.',
    browsers: [{name: 'Chrome', version: '76'}, {name: 'Safari', version: '9'}, {name: 'Firefox', version: '103'}, {name: 'Edge', version: '79'}],
    tips: [
      'Always include a semi-transparent background color so the element is visible if the filter fails.',
      'Remember the -webkit-backdrop-filter prefix for Safari support.',
      'Heavy use of large blur radiuses can impact rendering performance on lower-end devices.'
    ]
  },
  { 
    id: 'transforms', 
    title: '3D Transforms', 
    description: 'Manipulating elements in three-dimensional space.',
    longDescription: 'CSS 3D Transforms allow you to manipulate elements in three dimensions: rotating, scaling, pushing them along the Z-axis, or changing their perspective. Combined with transitions, they enable native, hardware-accelerated 3D interfaces without WebGL.',
    codeExample: `.scene {\n  perspective: 800px;\n}\n\n.card {\n  transform-style: preserve-3d;\n  transform: rotateX(25deg) rotateY(-25deg);\n  transition: transform 0.3s ease;\n}`,
    browserSupport: 'Excellent support across all modern browsers. Hardware acceleration is enabled by default.',
    browsers: [{name: 'Chrome', version: '36'}, {name: 'Safari', version: '9'}, {name: 'Firefox', version: '16'}, {name: 'Edge', version: '12'}],
    tips: [
      'Apply perspective to the physical parent of the transformed elements.',
      'Use transform-style: preserve-3d if you want nested elements to live in the same 3D space.',
      'Use translateZ to push elements closer to or further from the camera.'
    ]
  },
  { 
    id: 'typography', 
    title: 'Text Styling', 
    description: 'Gradients, strokes, and shadows applied to text.',
    longDescription: 'Modern CSS provides powerful tools for treating text as a graphic. You can clip backgrounds to the text shape, apply strokes, or create layered glowing shadows, opening up exciting editorial possibilities without relying on pre-rendered images.',
    codeExample: `.gradient-text {\n  background: linear-gradient(to right, #34d399, #22d3ee);\n  -webkit-background-clip: text;\n  color: transparent;\n}\n\n.stroked {\n  -webkit-text-stroke: 1.5px rgba(255,255,255,0.8);\n  color: transparent;\n}`,
    browserSupport: 'Widely supported, though primarily through -webkit- prefixed extensions.',
    browsers: [{name: 'Chrome', version: '4'}, {name: 'Safari', version: '4'}, {name: 'Firefox', version: '48'}, {name: 'Edge', version: '15'}],
    tips: [
      '-webkit-background-clip: text is standard practice for gradient text.',
      'When clipping gradients, you must set the text color to transparent.',
      'You can overlay mix-blend-mode on glowing text to make the glow react to its background.'
    ]
  },
  { 
    id: 'filters', 
    title: 'Image Filters', 
    description: 'Hardware-accelerated visual effects like blur and contrast.',
    longDescription: 'The CSS filter property provides access to hardware-accelerated effects like blurring, color shifting, or brightness adjustment. Unlike backdrop-filter, this applies to the element itself, making it perfect for image editing interfaces or hover states.',
    codeExample: `.filtered-image {\n  filter: blur(4px) brightness(1.2) contrast(1.1) grayscale(50%);\n}\n\n.hover-effect:hover {\n  filter: hue-rotate(90deg) drop-shadow(0 10px 20px rgba(0,0,0,0.5));\n}`,
    browserSupport: 'Excellent support. Works consistently across mobile and desktop environments.',
    browsers: [{name: 'Chrome', version: '53'}, {name: 'Safari', version: '9.1'}, {name: 'Firefox', version: '35'}, {name: 'Edge', version: '12'}],
    tips: [
      'Filters can be chained together in a single declaration.',
      'Use drop-shadow() instead of box-shadow when you want the shadow to follow the shape of a PNG with transparency.',
      'Animating filters is often GPU-accelerated and smooth.'
    ]
  },
  { 
    id: 'clip-path', 
    title: 'Geometry Masks', 
    description: 'Masking elements using complex geometric shapes.',
    longDescription: 'Clip-path creates a clipping region that sets what part of an element should be shown. Parts that are inside the region are shown, while those outside are hidden. It supports circles, polygons, and even custom SVG paths.',
    codeExample: `.circle-mask {\n  clip-path: circle(50% at 50% 50%);\n}\n\n.star-mask {\n  clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%);\n}\n\n.moving-mask {\n  transition: clip-path 0.5s ease-out;\n}`,
    browserSupport: 'Standard shapes are well supported. SVG paths have slightly more spotty support.',
    browsers: [{name: 'Chrome', version: '55'}, {name: 'Safari', version: '9.1'}, {name: 'Firefox', version: '54'}, {name: 'Edge', version: '79'}],
    tips: [
      'You can animate between clip paths if they share the exact same number of polygon points.',
      'Clip regions hide content visually but do NOT change the element\'s bounding box for layout purposes.',
      'Use an online generator to create complex polygon paths quickly.'
    ]
  },
  { 
    id: 'blend-modes', 
    title: 'Blend Modes', 
    description: 'Controlling how overlapping pixel colors interact.',
    longDescription: 'CSS Blend Modes (mix-blend-mode) describe how the content of an element should blend with the content of the element\'s parent and the element\'s background. It brings Photoshop-like compositing natively to the web.',
    codeExample: `.blended-layer {\n  mix-blend-mode: multiply;\n}\n\n.light-effect {\n  mix-blend-mode: screen;\n}\n\n/* Requires isolation to prevent blending with page background */\n.container {\n  isolation: isolate;\n}`,
    browserSupport: 'Strong support, though implementations can occasionally vary slightly in how colors are interpolated.',
    browsers: [{name: 'Chrome', version: '41'}, {name: 'Safari', version: '8'}, {name: 'Firefox', version: '32'}, {name: 'Edge', version: '79'}],
    tips: [
      'Use mix-blend-mode: screen for lighting effects and multiply for shadows over textures.',
      'Use isolation: isolate on a parent container if you want child elements to blend with each other but NOT the page background behind them.',
      'Difference and Exclusion modes are great for creating high-contrast custom cursors.'
    ]
  },
  { 
    id: 'shadows', 
    title: 'Depth & Shadows', 
    description: 'Using multiple layered shadows for elevation.',
    longDescription: 'Box-shadow enables the creation of complex depth effects. By layering multiple comma-separated shadows, you can achieve hyper-realistic lighting, soft gradients, or trendy neumorphic "soft UI" styles natively.',
    codeExample: `.neumorphic {\n  background: #e0e5ec;\n  box-shadow: \n    9px 9px 16px rgb(163,177,198,0.6), \n    -9px -9px 16px rgba(255,255,255, 0.5);\n}\n\n.inset-well {\n  box-shadow: inset 4px 4px 10px rgba(0,0,0,0.1);\n}`,
    browserSupport: 'Universal support for standard implementations.',
    browsers: [{name: 'Chrome', version: '10'}, {name: 'Safari', version: '5.1'}, {name: 'Firefox', version: '4'}, {name: 'Edge', version: '12'}],
    tips: [
      'Layering multiple subtle shadows using a comma separates looks much more realistic than a single dark shadow.',
      'Combine inset shadows with a border-radius to create recessed "wells" or pill buttons.',
      'Avoid high opacity in shadows; transparency is key to soft transitions.'
    ]
  },
  { 
    id: 'gradients', 
    title: 'Conic Gradients', 
    description: 'Creating sweeping radial color gradients.',
    longDescription: 'Conic gradients change color around a central point, sweeping out a circular area like a radar screen. While linear and radial gradients have been available for a while, conic gradients allow for complex pie charts and vivid sweeping backgrounds.',
    codeExample: `.radial-sweep {\n  background: conic-gradient(from 90deg, #6366f1, #ec4899, #fcd34d, #6366f1);\n}\n\n.pie-chart {\n  background: conic-gradient(red 40%, blue 0);\n  border-radius: 50%;\n}`,
    browserSupport: 'Excellent support in modern browsers, slightly newer than standard gradients.',
    browsers: [{name: 'Chrome', version: '69'}, {name: 'Safari', version: '12.1'}, {name: 'Firefox', version: '83'}, {name: 'Edge', version: '79'}],
    tips: [
      'Ending the gradient with the same color it starts with creates a seamless looping sweep.',
      'You can use hard stops (e.g. red 40%, blue 0) to create CSS-only pie charts.',
      'Combine them with animations to create rotating radar or neon spinner effects.'
    ]
  },
];
