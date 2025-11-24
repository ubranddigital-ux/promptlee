
'use client';

import { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';

const DEMO_SEQUENCES = [
  {
    title: 'Mode: Image / Social Media',
    framework: 'FRAMEWORK: MIDJOURNEY V6',
    lines: [
      { text: '// Idée photo de profil pour LinkedIn (simple)', isCommand: false },
      { text: '> promptmaster run --target=LinkedIn --style=Corporate-minimal', isCommand: true },
      { text: '[OUTPUT]: Portrait professionnel, éclairage studio doux, arrière-plan flou (bokeh), perspective épaules en haut, pour un profil 8:10. --v 6.0', isCommand: false, isOutput: true },
    ],
  },
  {
    title: 'Mode: Vidéo / Short-Form',
    framework: 'MODE: TIKTOK / REELS',
    lines: [
        { text: '// Séquence vidéo courte sur un produit tech (rapide)', isCommand: false },
        { text: '> promptmaster run --target=TikTok --style=High-Energy', isCommand: true },
        { text: '[OUTPUT]: Scène de 12s, mouvements de caméra rapides (zoom, pan), résolution verticale 9:16, couleurs vives et saturées, rythme monté pour l\'attention. --fps 60', isCommand: false, isOutput: true },
    ],
  },
  {
    title: 'Mode: Code / Dev',
    framework: 'FRAMEWORK: REACT/TSX',
    lines: [
        { text: '// Composant CTA pour une app de dev (lovable.dev)', isCommand: false },
        { text: '> promptmaster run --target=bolt.new --mode=TSX-Elegant', isCommand: true },
        { text: '[OUTPUT]: Agir comme Senior Dev. Créer un composant TypeScript pour Next.js 14, utilisant les classes Tailwind pour un bouton avec un effet de plasma au survol.', isCommand: false, isOutput: true },
    ],
  },
    {
    title: 'Mode: Texte / SEO',
    framework: 'MODE: SEO ARTICLE',
    lines: [
        { text: '// Article de blog sur la productivité (SEO)', isCommand: false },
        { text: '> promptmaster run --target=SEO-Article --topic=Prompt-Engineering-2026', isCommand: true },
        { text: '[OUTPUT]: Structure H1/H2 optimisée pour le mot-clé principal. Utiliser un ton d\'expert, avec une liste à puces pour les 5 meilleurs frameworks. Exigence de 1500 mots minimum. (Structure Markdown détaillée).', isCommand: false, isOutput: true },
    ],
  },
];

const TYPING_SPEED = 40; // Faster typing speed
const COMMAND_DELAY = 1000;
const OUTPUT_DELAY = 2500;
const CYCLE_DELAY = 8000; // Total time for one sequence cycle

export function AnimatedTerminalDemo() {
  const [sequenceIndex, setSequenceIndex] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  
  // This state key forces re-animation of the component on sequence change
  const [animationKey, setAnimationKey] = useState(0);

  // Main cycle effect
  useEffect(() => {
    const cycleInterval = setInterval(() => {
        setSequenceIndex(prev => {
            const nextIndex = (prev + 1) % DEMO_SEQUENCES.length;
            setAnimationKey(nextIndex); // Update key to trigger re-render with animation
            return nextIndex;
        });
        setLineIndex(0);
        setTypedText('');
    }, CYCLE_DELAY);

    return () => clearInterval(cycleInterval);
  }, []);

  // Typing effect for each line
  useEffect(() => {
    // Reset line index when sequence changes
    setLineIndex(0);
  }, [sequenceIndex]);
  
  useEffect(() => {
    if (lineIndex < DEMO_SEQUENCES[sequenceIndex].lines.length) {
      const currentLine = DEMO_SEQUENCES[sequenceIndex].lines[lineIndex];
      let charIndex = 0;
      
      const typingInterval = setInterval(() => {
        if (charIndex < currentLine.text.length) {
          setTypedText(currentLine.text.substring(0, charIndex + 1));
          charIndex++;
        } else {
          clearInterval(typingInterval);
          const delay = currentLine.isCommand ? COMMAND_DELAY : (currentLine.isOutput ? OUTPUT_DELAY : 1000);
          setTimeout(() => setLineIndex(prev => prev + 1), delay);
        }
      }, currentLine.isOutput ? 0 : TYPING_SPEED); // Display output instantly

      return () => clearInterval(typingInterval);
    }
  }, [lineIndex, sequenceIndex]);

  const currentSequence = DEMO_SEQUENCES[sequenceIndex];

  return (
    <div className="max-w-6xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={animationKey}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <div className="bg-[#0c0c0c]/90 border border-white/10 rounded-xl overflow-hidden glass-effect shadow-2xl relative">
              <div className="bg-white/5 border-b border-white/5 px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                      <div className="flex space-x-2 mr-4">
                      <div className="w-3 h-3 bg-[#ff5f56] rounded-full"></div>
                      <div className="w-3 h-3 bg-[#ffbd2e] rounded-full"></div>
                      <div className="w-3 h-3 bg-[#27c93f] rounded-full"></div>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-400 text-xs font-mono">
                      <Terminal className="w-3 h-3" />
                      <span>promptmaster-cli — bash</span>
                      </div>
                  </div>
                   <div className="text-xs font-mono text-primary font-bold bg-primary/10 px-2 py-1 rounded-md border border-primary/20">
                       {currentSequence.title}
                   </div>
              </div>

              <div className="p-6 lg:p-10 font-mono text-sm sm:text-base leading-relaxed overflow-hidden relative min-h-[190px]">
                  <div className="space-y-2">
                      {currentSequence.lines.map((line, idx) => {
                          if (idx < lineIndex) {
                              if (line.isOutput) {
                                  return <div key={idx} className="text-primary mt-2 p-3 bg-primary/5 border border-primary/10 rounded font-mono text-xs sm:text-sm">{line.text}</div>;
                              }
                              return <div key={idx} className={line.isCommand ? "text-white flex" : "text-gray-500"}>
                                  {line.isCommand && <span className="text-primary mr-2">❯</span>}
                                  {line.text}
                              </div>
                          }
                          return null;
                      })}
                      {lineIndex < currentSequence.lines.length && (
                          <div className={currentSequence.lines[lineIndex].isCommand ? "text-white flex" : "text-gray-500"}>
                               {currentSequence.lines[lineIndex].isCommand && <span className="text-primary mr-2">❯</span>}
                              <span>{typedText}</span>
                              <span className="animate-blink bg-white w-2 h-4 ml-1"></span>
                          </div>
                      )}
                  </div>
              </div>

              <div className="bg-white/5 border-t border-white/5 px-6 py-2 flex items-center justify-between text-xs font-mono text-gray-500">
                  <div className="flex items-center space-x-4">
                  <span className="flex items-center">
                      <span className="w-2 h-2 rounded-full bg-cyan-500/50 mr-2 animate-pulse"></span>
                      Connected to Neural Engine
                  </span>
                  </div>
                  <div className="flex items-center space-x-4">
                  <span>v2.4.0</span>
                  <span>LATENCY: 42ms</span>
                  <span className="text-cyan-400">{currentSequence.framework}</span>
                  </div>
              </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
