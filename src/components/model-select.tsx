
'use client';

import * as Select from '@radix-ui/react-select';
import { HugeiconsIcon } from '@hugeicons/react';
import { Tick01Icon, ChevronDownIcon } from '@hugeicons/core-free-icons';
import { cn } from '@/lib/utils';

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

      <Select.Root value={value} onValueChange={onChange}>
        <Select.Trigger className="inline-flex items-center justify-between w-full px-3 py-2 bg-background border border-input rounded-md h-10 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
          <Select.Value placeholder="Sélectionner un modèle..." />
          <Select.Icon>
            <HugeiconsIcon icon={ChevronDownIcon} className="w-4 h-4" />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Content
            className="overflow-hidden bg-popover border border-border rounded-md shadow-lg z-[100] animate-dropdown-open"
            position="popper"
            side="bottom"
            sideOffset={8}
          >
            <Select.Viewport className="p-1">
              {models.map((model) => (
                <Select.Item
                  key={model.value}
                  value={model.value}
                  className={cn(
                    'relative flex items-center w-full rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none cursor-pointer select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50'
                  )}
                >
                  <Select.ItemText>{model.label}</Select.ItemText>
                  <Select.ItemIndicator className="absolute left-2 inline-flex items-center justify-center">
                    <HugeiconsIcon icon={Tick01Icon} className="w-4 h-4" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
