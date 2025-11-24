
'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown } from 'lucide-react';

const models = [
    { value: 'Midjourney v6', label: 'Midjourney v6' },
    { value: 'DALL·E 3 / 4', label: 'DALL·E 3 / 4' },
    { value: 'Flux.1 / Flux Schnell', label: 'Flux.1 / Flux Schnell' },
    { value: 'Stable Diffusion XL', label: 'Stable Diffusion XL' },
    { value: 'Ideogram', label: 'Ideogram' },
    { value: 'Firefly', label: 'Firefly' },
    { value: 'Playground v2', label: 'Playground v2' },
    { value: 'Développeur Code', label: 'Développeur Code' },
    { value: 'Création Video', label: 'Création Video' },
];

type ModelSelectProps = {
  value: string;
  onChange: (value: string) => void;
};

export function ModelSelect({ value, onChange }: ModelSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedModel = useMemo(
    () => models.find((m) => m.value === value) || models[0],
    [value]
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (model: typeof models[0]) => {
    onChange(model.value);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className="relative w-full">
      <label className="text-lg font-medium text-foreground mb-2 block">
        Optimiser pour
      </label>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2 bg-background border border-input rounded-md h-10 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span className="text-foreground">{selectedModel.label}</span>
        <ChevronDown 
          className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 mt-2 bg-popover border-border rounded-md shadow-lg overflow-hidden z-50 animate-in fade-in-0 zoom-in-95">
            <div className="max-h-60 overflow-y-auto p-1">
              {models.map((model) => (
                <button
                  key={model.value}
                  type="button"
                  onClick={() => handleSelect(model)}
                  className={`w-full text-left px-2 py-1.5 text-sm rounded-sm outline-none transition-colors ${
                    selectedModel.value === model.value
                      ? 'bg-accent text-accent-foreground'
                      : 'text-popover-foreground hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  {model.label}
                </button>
              ))}
            </div>
          </div>
      )}
    </div>
  )
}
