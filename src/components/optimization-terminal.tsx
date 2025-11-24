"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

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
          // The parent component will unmount this when isLoading becomes false
          return prev;
        });
      }, 800); // Slightly faster for a better feel

      return () => clearInterval(interval);
    }
  }, [isLoading]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <Card className="w-[90vw] max-w-[650px] bg-card/90 backdrop-blur-xl border-border/50 text-foreground shadow-2xl rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                   <Loader2 className="h-5 w-5 text-primary animate-spin" />
                  <h2 className="text-xl font-semibold text-primary">
                    Optimisation en cours…
                  </h2>
                </div>
                <div className="space-y-3">
                  {steps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ 
                        opacity: index <= currentStep ? 1 : 0.4,
                        y: 0,
                      }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className={`flex items-center gap-3 text-sm transition-colors duration-300 ${
                        index === currentStep ? 'text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      <motion.div
                        initial={false}
                        animate={{ scale: index <= currentStep ? 1 : 0.8 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="w-3.5 h-3.5 flex-shrink-0"
                      >
                         <div
                          className={`w-full h-full rounded-full transition-colors duration-300 ${
                            index < currentStep
                              ? 'bg-green-500' // Completed step
                              : index === currentStep
                              ? 'bg-primary animate-pulse' // Current step
                              : 'bg-muted-foreground/30' // Pending step
                          }`}
                        />
                      </motion.div>
                      <span>{step}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
