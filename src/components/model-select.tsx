
'use client';

import * as React from 'react';
import { Check, ChevronDown } from 'lucide-react';

import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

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
  return (
    <div className="w-full">
      <label className="block text-lg font-medium mb-2 text-foreground">
        Optimiser pour
      </label>

      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Sélectionner un modèle..." />
        </SelectTrigger>
        <SelectContent>
          {models.map((model) => (
            <SelectItem key={model.value} value={model.value}>
              {model.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
