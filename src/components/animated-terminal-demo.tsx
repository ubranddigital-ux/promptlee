
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { HugeiconsIcon } from '@hugeicons/react';
import { AiPromptIcon, CodeIcon, MagicWand02Icon } from '@hugeicons/core-free-icons';


const DEMO_SEQUENCES = [
  {
    title: 'Optimisation Image',
    icon: MagicWand02Icon,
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
    icon: CodeIcon,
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
    icon: AiPromptIcon,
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

const STEP_INTERVAL = 1200; 

export function AnimatedTerminalDemo() {
  const [sequenceIndex, setSequenceIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  // Main cycle for sequences
  useEffect(() => {
    const totalDuration = DEMO_SEQUENCES[0].steps.length * STEP_INTERVAL + 1500;
    
    const cycleInterval = setInterval(() => {
      setIsExiting(true);
      setTimeout(() => {
        setSequenceIndex(prev => (prev + 1) % DEMO_SEQUENCES.length);
        setIsExiting(false);
      }, 500);
    }, totalDuration);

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
        <div className={`transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`}>
            <Card className="w-full bg-card/90 backdrop-blur-xl border-primary/20 text-foreground shadow-2xl rounded-2xl overflow-hidden animate-in fade-in-0 duration-500">
                <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <HugeiconsIcon icon={Icon} className="h-5 w-5 text-primary" />
                        <h2 className="text-xl font-semibold text-primary">
                            {sequence.title}
                        </h2>
                    </div>
                    <div className="space-y-3 font-mono text-sm">
                        {sequence.steps.map((step, index) => (
                            <div
                                key={index}
                                className={`flex items-center gap-3 transition-all duration-300 ${
                                    index < currentStep ? 'text-foreground opacity-100' : 'text-muted-foreground opacity-40'
                                }`}
                                style={{ transform: index < currentStep ? 'translateY(0)' : 'translateY(10px)' }}
                            >
                                <div className="w-3.5 h-3.5 flex-shrink-0 transition-transform duration-300" style={{ transform: index < currentStep ? 'scale(1)' : 'scale(0.8)' }}>
                                    <div
                                        className={`w-full h-full rounded-full transition-colors duration-300 ${
                                            index < currentStep - 1
                                            ? 'bg-green-500' // Completed
                                            : index === currentStep -1
                                            ? 'bg-primary animate-pulse' // Current
                                            : 'bg-muted-foreground/30' // Pending
                                        }`}
                                    />
                                </div>
                                <span>{step}</span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
