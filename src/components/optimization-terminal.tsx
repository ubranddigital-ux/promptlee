"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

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
          // Don't clear interval, let it loop or stay at the end
          // The parent component will unmount this when isLoading becomes false
          return prev;
        });
      }, 1000); // Adjust timing as needed

      return () => clearInterval(interval);
    }
  }, [isLoading]);

  if (!isLoading) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
      >
        <Card className="w-[90vw] max-w-[700px] bg-card/80 backdrop-blur-xl border-border/50 text-foreground shadow-2xl rounded-2xl">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4 text-primary">
              Optimisation du prompt en cours…
            </h2>
            <div className="space-y-3">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: index <= currentStep ? 1 : 0.3 }}
                  transition={{ duration: 0.3 }}
                  className={`flex items-center gap-3 text-sm ${
                    index === currentStep ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  <motion.div
                    initial={false}
                    animate={{ scale: index <= currentStep ? 1 : 0.7 }}
                    transition={{ duration: 0.3 }}
                    className={`w-3 h-3 rounded-full ${
                      index <= currentStep
                        ? 'bg-primary shadow-[0_0_10px_hsl(var(--primary))]'
                        : 'bg-muted-foreground/50'
                    }`}
                  />
                  <span>{step}</span>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}
