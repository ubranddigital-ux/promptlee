
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Bot, Cpu, Sparkles, Terminal } from 'lucide-react';

const DEMO_SEQUENCES = [
  {
    title: 'Optimisation Image',
    icon: Sparkles,
    steps: [
      'Analyse du prompt initial: "un cyber-samouraï"',
      'Détection du modèle cible: Midjourney v6',
      'Enrichissement sémantique: "rues de Neo-Kyoto, 2077"',
      'Ajout de modificateurs de style: "cinematic, photorealistic"',
      'Génération des variations créatives...',
      'Prompt final optimisé prêt.',
    ],
  },
  {
    title: 'Optimisation Vidéo',
    icon: Cpu,
    steps: [
      'Analyse du prompt: "clip produit tech"',
      'Détection du modèle cible: TikTok / Reels',
      'Optimisation du rythme: "mouvements rapides, coupes nettes"',
      'Spécification technique: "9:16, couleurs saturées, 60fps"',
      'Ajout de l\'intention: "maximiser la rétention"',
      'Script de scène généré.',
    ],
  },
  {
    title: 'Optimisation Code',
    icon: Terminal,
    steps: [
      'Analyse de la demande: "composant CTA pour Next.js"',
      'Détection du framework: React / Tailwind CSS',
      'Définition de l\'action: "Agir comme Senior Dev"',
      'Spécification du style: "design épuré avec effet au survol"',
      'Génération du code TypeScript...',
      'Composant TSX prêt à être intégré.',
    ],
  },
];

const STEP_INTERVAL = 1200; // Time per step
const CYCLE_DELAY = DEMO_SEQUENCES.length * STEP_INTERVAL * 1.5;

export function AnimatedTerminalDemo() {
  const [sequenceIndex, setSequenceIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  // Main cycle for sequences
  useEffect(() => {
    const cycleInterval = setInterval(() => {
      setSequenceIndex(prev => (prev + 1) % DEMO_SEQUENCES.length);
    }, CYCLE_DELAY);

    return () => clearInterval(cycleInterval);
  }, []);

  // Animation for steps within a sequence
  useEffect(() => {
    setCurrentStep(0);
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < DEMO_SEQUENCES[sequenceIndex].steps.length) {
          return prev + 1;
        }
        clearInterval(stepInterval);
        return prev;
      });
    }, STEP_INTERVAL);

    return () => clearInterval(stepInterval);
  }, [sequenceIndex]);


  const sequence = DEMO_SEQUENCES[sequenceIndex];
  const Icon = sequence.icon;

  return (
    <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
            <motion.div
                key={sequenceIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
            >
                <Card className="w-full bg-card/90 backdrop-blur-xl border-primary/20 text-foreground shadow-2xl rounded-2xl overflow-hidden">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <Icon className="h-5 w-5 text-primary" />
                            <h2 className="text-xl font-semibold text-primary">
                                {sequence.title}
                            </h2>
                        </div>
                        <div className="space-y-3 font-mono text-sm">
                            {sequence.steps.map((step, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{
                                        opacity: index < currentStep ? 1 : 0.4,
                                        y: index < currentStep ? 0 : 10,
                                    }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    className={`flex items-center gap-3 transition-colors duration-300 ${
                                        index === currentStep -1 ? 'text-foreground' : 'text-muted-foreground'
                                    }`}
                                >
                                    <motion.div
                                        initial={false}
                                        animate={{ scale: index < currentStep ? 1 : 0.8 }}
                                        transition={{ duration: 0.3, ease: 'easeOut' }}
                                        className="w-3.5 h-3.5 flex-shrink-0"
                                    >
                                        <div
                                            className={`w-full h-full rounded-full transition-colors duration-300 ${
                                                index < currentStep - 1
                                                ? 'bg-green-500' // Completed
                                                : index === currentStep -1
                                                ? 'bg-primary animate-pulse' // Current
                                                : 'bg-muted-foreground/30' // Pending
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
        </AnimatePresence>
    </div>
  );
}
