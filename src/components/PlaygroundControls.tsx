import React from 'react';

interface ControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (val: number) => void;
  unit?: string;
}

export function ControlSlider({ label, value, min, max, step = 1, onChange, unit = '' }: ControlProps) {
  return (
    <div className="mb-5 last:mb-0">
      <div className="flex justify-between items-center mb-2 px-1">
        <span className="text-xs font-medium text-neutral-400">{label}</span>
        <span className="text-xs font-mono text-neutral-500 tabular-nums">{value}{unit}</span>
      </div>
      <input 
        type="range" 
        min={min} 
        max={max} 
        step={step}
        value={value} 
        onChange={e => onChange(Number(e.target.value))} 
        className="w-full h-1 bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-neutral-800 dark:[&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full"
      />
    </div>
  );
}

interface SelectProps {
  label: string;
  value: string;
  options: { label: string; value: string }[];
  onChange: (val: string) => void;
}

export function ControlSelect({ label, value, options, onChange }: SelectProps) {
  return (
    <div className="mb-5 last:mb-0">
      <div className="flex justify-between items-center mb-2 px-1">
        <span className="text-xs font-medium text-neutral-400">{label}</span>
      </div>
      <div className="relative">
        <select 
          value={value} 
          onChange={e => onChange(e.target.value)} 
          className="w-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 text-sm text-neutral-900 dark:text-neutral-200 rounded-xl px-3 py-2 appearance-none outline-none focus:border-neutral-400 dark:focus:border-neutral-500"
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-neutral-500">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
        </div>
      </div>
    </div>
  );
}

interface ColorProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
}

export function ControlColor({ label, value, onChange }: ColorProps) {
  return (
    <div className="mb-5 last:mb-0">
      <div className="flex justify-between items-center mb-2 px-1">
        <span className="text-xs font-medium text-neutral-400">{label}</span>
      </div>
      <div className="flex items-center gap-3">
        <input 
          type="color" 
          value={value} 
          onChange={e => onChange(e.target.value)} 
          className="w-8 h-8 rounded-full border-0 bg-transparent p-0 cursor-pointer overflow-hidden [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:border-none [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border [&::-webkit-color-swatch]:border-black/10 dark:[&::-webkit-color-swatch]:border-white/10"
        />
        <span className="text-xs font-mono text-neutral-500 uppercase">{value}</span>
      </div>
    </div>
  );
}

interface ToggleProps {
  label: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}

export function ControlToggle({ label, checked, onChange }: ToggleProps) {
  return (
    <div className="mb-5 last:mb-0 flex justify-between items-center px-1">
      <span className="text-xs font-medium text-neutral-400">{label}</span>
      <button
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 dark:focus:ring-offset-black ${
          checked ? 'bg-neutral-800 dark:bg-neutral-200' : 'bg-neutral-200 dark:bg-neutral-800'
        }`}
      >
        <span
          className={`inline-block h-3 w-3 transform rounded-full bg-white dark:bg-neutral-900 transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}
