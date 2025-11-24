
'use client';

import { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';
import { cn } from '@/lib/utils';

const DEMO_SEQUENCES = [
  {
    command: 'promptmaster optimize --idea "cat in space" --style "cinematic" --target "image"',
    framework: 'FRAMEWORK: MIDJOURNEY V6',
    lines: [
      { text: 'Analyzing semantic intent...', style: 'text-gray-400 italic' },
      { text: 'Detected missing parameters: Lighting, Camera Angle, Resolution', style: 'text-gray-400 italic' },
      { text: 'Accessing Midjourney v6 Knowledge Base...', style: 'text-blue-400', prefix: '[PROCESS] ' },
      { text: 'Injecting style modifiers: [Volumetric Lighting, 8k, Octane Render]...', style: 'text-blue-400', prefix: '[PROCESS] ' },
      { text: '>> OPTIMIZATION COMPLETE (0.42s)', style: 'text-green-400 font-bold mt-2' },
      { text: '/imagine prompt: A hyper-realistic close-up portrait of a Maine Coon cat floating in zero gravity inside a futuristic space station airlock. Bioluminescent stars visible through the porthole window. Cinematic, volumetric lighting, 8k, photorealistic, Octane Render. --ar 16:9 --v 6.0', style: 'text-gray-300 mt-2 p-3 bg-white/5 border border-white/10 rounded font-mono text-xs sm:text-sm' },
    ],
  },
  {
    command: 'promptmaster optimize --idea "short video of a robot dancing in the rain" --target "video"',
    framework: 'MODE: TIKTOK REELS',
    lines: [
        { text: 'Analyzing for high-impact visual hooks...', style: 'text-gray-400 italic' },
        { text: 'Detected target platform: Short-form video (TikTok/Reels)', style: 'text-gray-400 italic' },
        { text: 'Accessing Sora/Veo Video Gen Knowledge Base...', style: 'text-blue-400', prefix: '[PROCESS] ' },
        { text: 'Injecting kinetic camera movements and dynamic pacing...', style: 'text-blue-400', prefix: '[PROCESS] ' },
        { text: '>> OPTIMIZATION COMPLETE (0.68s)', style: 'text-green-400 font-bold mt-2' },
        { text: 'A dynamic, cinematic 4K vertical video of a sleek chrome robot performing a fluid hip-hop dance in a neon-lit alleyway at night. Rain slicks the pavement, reflecting the vibrant pink and blue lights. Fast cuts, energetic camera motion, dramatic low-angle shots. Shot on Arri Alexa, trending on TikTok. --ar 9:16', style: 'text-gray-300 mt-2 p-3 bg-white/5 border border-white/10 rounded font-mono text-xs sm:text-sm' },
    ],
  },
  {
    command: 'promptmaster optimize --task "create a react component for a login form" --target "code"',
    framework: 'FRAMEWORK: REACT/TS',
    lines: [
        { text: 'Analyzing component requirements...', style: 'text-gray-400 italic' },
        { text: 'Detected technology stack: React, TypeScript, Tailwind CSS', style: 'text-gray-400 italic' },
        { text: 'Accessing Component Generation Pattern Library...', style: 'text-blue-400', prefix: '[PROCESS] ' },
        { text: 'Structuring code with best practices: hooks, form handling, accessibility...', style: 'text-blue-400', prefix: '[PROCESS] ' },
        { text: '>> OPTIMIZATION COMPLETE (0.85s)', style: 'text-green-400 font-bold mt-2' },
        { text: '```tsx\n// src/components/LoginForm.tsx\nimport React, { useState } from "react";\n\nconst LoginForm = () => {\n  // ... (fully-functional React component code)\n};\n\nexport default LoginForm;\n```', style: 'text-gray-300 mt-2 p-3 bg-white/5 border border-white/10 rounded font-mono text-xs sm:text-sm' },
    ],
  },
    {
    command: 'promptmaster optimize --topic "benefits of intermittent fasting" --target "seo"',
    framework: 'MODE: SEO ARTICLE',
    lines: [
        { text: 'Analyzing topic for Search Engine Optimization...', style: 'text-gray-400 italic' },
        { text: 'Identifying keywords and user intent (informational)', style: 'text-gray-400 italic' },
        { text: 'Accessing SEO & Content Marketing Frameworks...', style: 'text-blue-400', prefix: '[PROCESS] ' },
        { text: 'Structuring for "People Also Ask" and featured snippets...', style: 'text-blue-400', prefix: '[PROCESS] ' },
        { text: '>> OPTIMIZATION COMPLETE (1.12s)', style: 'text-green-400 font-bold mt-2' },
        { text: 'Write a comprehensive, 2000-word SEO-optimized article on the benefits of intermittent fasting. Target the keyword "intermittent fasting benefits". Structure with a clear H1, H2, and H3 hierarchy. Include a "What Is Intermittent Fasting?" section, cover benefits like weight loss and cellular repair, and answer common questions in a FAQ section.', style: 'text-gray-300 mt-2 p-3 bg-white/5 border border-white/10 rounded font-mono text-xs sm:text-sm' },
    ],
  },
];

const TYPING_SPEED = 30; // ms per character
const LINE_DELAY = 100; // ms between lines
const CYCLE_DELAY = 8000; // ms between demos

export function AnimatedTerminalDemo() {
  const [currentSequenceIndex, setCurrentSequenceIndex] = useState(0);
  const [displayedLines, setDisplayedLines] = useState<any[]>([]);
  const [currentTypingLine, setCurrentTypingLine] = useState('');
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  const currentSequence = DEMO_SEQUENCES[currentSequenceIndex];

  // Effect to cycle through the demo sequences
  useEffect(() => {
    const cycleInterval = setInterval(() => {
      setCurrentSequenceIndex(prevIndex => (prevIndex + 1) % DEMO_SEQUENCES.length);
      setDisplayedLines([]);
      setCurrentLineIndex(0);
      setCurrentTypingLine('');
    }, CYCLE_DELAY);

    return () => clearInterval(cycleInterval);
  }, []);

  // Effect to handle the typing of a single line
  useEffect(() => {
    if (currentLineIndex < currentSequence.lines.length) {
      const lineToType = currentSequence.lines[currentLineIndex];
      let charIndex = 0;
      
      const typingInterval = setInterval(() => {
        if (charIndex < lineToType.text.length) {
          setCurrentTypingLine(prev => prev + lineToType.text.charAt(charIndex));
          charIndex++;
        } else {
          clearInterval(typingInterval);
          // Add a delay before showing the next line
          setTimeout(() => {
            setDisplayedLines(prev => [...prev, { ...lineToType, text: currentTypingLine }]);
            setCurrentTypingLine('');
            setCurrentLineIndex(prev => prev + 1);
          }, LINE_DELAY);
        }
      }, TYPING_SPEED);

      return () => clearInterval(typingInterval);
    }
  }, [currentLineIndex, currentSequence.lines]);
  
  const renderLine = (line: any, index: number) => {
    const textToShow = line.text || '';
    return (
        <div key={index} className={line.style}>
            {line.prefix && <span>{line.prefix}</span>}
            <span>{textToShow}</span>
        </div>
    );
  };
  
  return (
    <div className="max-w-6xl mx-auto">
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
              <span>promptmaster-cli — bash — 80x24</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold bg-white/5 px-2 py-1 rounded">Interactive Mode</span>
          </div>
        </div>

        <div className="p-6 lg:p-10 font-mono text-sm sm:text-base leading-relaxed overflow-hidden relative min-h-[280px]">
          <div className="space-y-2">
            <div className="text-white flex">
                <span className="text-cyan-400 mr-2">➜</span> 
                <span>{currentSequence.command}</span>
            </div>
            {displayedLines.map(renderLine)}
            {currentLineIndex < currentSequence.lines.length && (
              <div className={cn(currentSequence.lines[currentLineIndex].style, 'flex')}>
                {currentSequence.lines[currentLineIndex].prefix && <span>{currentSequence.lines[currentLineIndex].prefix}</span>}
                <span>{currentTypingLine}</span>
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
    </div>
  );
}
