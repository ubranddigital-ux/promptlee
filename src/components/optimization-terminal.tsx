"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Loader, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

// Steps displayed during optimization
const steps = [
  'Analyse du prompt utilisateur…',
  'Détection automatique du modèle (MJ / DALL·E / Flux)…',
  'Structuration des éléments visuels…',
  'Optimisation stylistique…',
  'Génération des variations créatives…',
  'Finalisation du prompt optimisé…',
];

type OptimizationTerminalProps = {
  isLoading: boolean;
};

export function OptimizationTerminal({ isLoading }: OptimizationTerminalProps) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (isLoading) {
      setCurrentStep(0);
      const interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev < steps.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 800);

      return () => clearInterval(interval);
    }
  }, [isLoading]);

  if (!isLoading) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in-0 duration-300">
      <Card className="w-[90vw] max-w-[650px] bg-card/90 backdrop-blur-xl border-border/50 text-foreground shadow-2xl rounded-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Loader className="h-5 w-5 text-primary animate-spin" />
            <h2 className="text-xl font-semibold text-primary">
              Optimisation en cours…
            </h2>
          </div>
          <div className="space-y-3">
            {steps.map((step, index) => (
              <div
                key={index}
                className={cn(
                  'flex items-center gap-3 text-sm transition-all duration-300',
                  index <= currentStep ? 'text-foreground' : 'text-muted-foreground opacity-40',
                )}
              >
                <div
                  className={cn(
                    'w-4 h-4 flex-shrink-0 flex items-center justify-center transition-transform duration-300',
                    index <= currentStep ? 'scale-100' : 'scale-80'
                  )}
                >
                  {index < currentStep ? (
                     <Check className="h-4 w-4 text-green-500" />
                  ) : index === currentStep ? (
                    <div className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
                  ) : (
                    <div className="w-2.5 h-2.5 bg-muted-foreground/30 rounded-full" />
                  )}
                </div>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
