"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { CopyIcon, Tick01Icon } from "@hugeicons/core-free-icons";

type PromptVariation = {
  title: string;
  prompt_text: string;
};

type OptimizedPromptDisplayProps = {
  variations: PromptVariation[];
};

export function OptimizedPromptDisplay({ variations }: OptimizedPromptDisplayProps) {
  const [copiedStates, setCopiedStates] = useState<Record<number, boolean>>({});

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedStates(prev => ({ ...prev, [index]: true }));
    setTimeout(() => setCopiedStates(prev => ({ ...prev, [index]: false })), 2000);
  };

  if (!variations || variations.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
       <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground animate-in fade-in-0 duration-500">
          ✨ Vos Prompts Experts sont Prêts !
        </h2>
      </div>
      {variations.map((variation, index) => (
        <Card 
          key={index} 
          className="animate-in fade-in-0 duration-500 border-border/60 glass-effect"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-semibold text-primary">{variation.title}</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => handleCopy(variation.prompt_text, index)} aria-label="Copier le prompt">
              {copiedStates[index] ? (
                <HugeiconsIcon icon={Tick01Icon} className="h-5 w-5 text-green-500" />
              ) : (
                <HugeiconsIcon icon={CopyIcon} className="h-5 w-5 text-foreground/80 transition-transform hover:scale-110" />
              )}
            </Button>
          </CardHeader>
          <CardContent>
            <div className="bg-background/30 p-4 rounded-md border border-input">
              <p className="text-base whitespace-pre-wrap font-mono text-foreground/90">
                {variation.prompt_text}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
