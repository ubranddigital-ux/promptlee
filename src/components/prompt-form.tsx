
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { optimizePrompt } from "@/app/actions/generate-prompt";
import { OptimizationTerminal } from "@/components/optimization-terminal";

const FormSchema = z.object({
  prompt: z.string().min(10, {
    message: "Le prompt doit contenir au moins 10 caractères.",
  }),
  targetAI: z.enum([
    "Texte Générique",
    "Midjourney v6",
    "DALL·E 3 / 4",
    "Flux.1 / Flux Schnell",
    "Stable Diffusion XL",
    "Ideogram",
    "Firefly",
    "Playground v2",
    "Développeur Code",
    "Création Video",
  ]),
});

type FormValues = z.infer<typeof FormSchema>;

type PromptVariation = {
  title: string;
  prompt: string;
};

export function PromptForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [optimizedVariations, setOptimizedVariations] = useState<PromptVariation[]>([]);
  const [copiedStates, setCopiedStates] = useState<Record<number, boolean>>({});
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      prompt: "",
      targetAI: "Midjourney v6",
    },
  });

  function parseVariations(text: string): PromptVariation[] {
    const lines = text.trim().split('\n').filter(line => line.trim() !== '');
    const variations: PromptVariation[] = [];
  
    if (lines.length === 1) {
      return [{ title: 'Prompt Optimisé', prompt: lines[0] }];
    }

    const midjourneyRegex = /^(V\d+)\s*–\s*(.*)/;
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const match = line.match(midjourneyRegex);
        if (match && (i + 1 < lines.length) && !lines[i+1].match(midjourneyRegex)) {
            const title = `${match[1]} – ${match[2]}`.trim();
            const prompt = lines[i + 1].trim();
            variations.push({ title, prompt });
            i++; 
        } else if(variations.length > 0) {
            variations[variations.length - 1].prompt += '\n' + line;
        } else {
            if (i === 0) {
                 variations.push({ title: "Prompt Optimisé", prompt: line });
            } else {
                 variations[0].prompt += '\n' + line;
            }
        }
    }
    
    if (variations.length === 0 && lines.length > 0) {
      return [{ title: 'Prompt Optimisé', prompt: lines.join('\n') }];
    }

    return variations;
  }

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setOptimizedVariations([]);

    try {
      const result = await optimizePrompt(values);
      const variations = parseVariations(result.optimizedPrompt);
      setOptimizedVariations(variations);
    } catch (error) {
      console.error("Error optimizing prompt:", error);
      toast({
        title: "Erreur d'optimisation",
        description: "Une erreur est survenue lors de la communication avec l'IA. Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedStates(prev => ({ ...prev, [index]: true }));
    setTimeout(() => setCopiedStates(prev => ({ ...prev, [index]: false })), 2000);
  };

  return (
    <>
      <OptimizationTerminal isLoading={isLoading} />
      <div className="space-y-8">
        <Card className="border-border/60">
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="prompt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Votre Idée de Prompt</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Ex: Un astronaute surfant sur une vague galactique..."
                          className="min-h-[150px] resize-y text-base"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="targetAI"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Optimiser pour</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Choisissez un modèle d'IA" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Texte Générique">Texte Générique</SelectItem>
                          <SelectItem value="Midjourney v6">Midjourney v6</SelectItem>
                          <SelectItem value="DALL·E 3 / 4">DALL·E 3 / 4</SelectItem>
                          <SelectItem value="Flux.1 / Flux Schnell">Flux.1 / Flux Schnell</SelectItem>
                          <SelectItem value="Stable Diffusion XL">Stable Diffusion XL</SelectItem>
                          <SelectItem value="Ideogram">Ideogram</SelectItem>
                          <SelectItem value="Firefly">Firefly</SelectItem>
                          <SelectItem value="Playground v2">Playground v2</SelectItem>
                          <SelectItem value="Développeur Code">Développeur Code</SelectItem>
                          <SelectItem value="Création Video">Création Video</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" className="w-full text-lg animate-glow shadow-primary" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Optimisation en cours...
                    </>
                  ) : (
                    "Optimiser le Prompt"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        {optimizedVariations.length > 0 && !isLoading && (
          <div className="space-y-4">
            {optimizedVariations.map((variation, index) => (
              <Card key={index} className="animate-in fade-in-0 duration-500 border-border/60">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-lg">{variation.title}</CardTitle>
                  <Button variant="ghost" size="icon" onClick={() => handleCopy(variation.prompt, index)} aria-label="Copier le prompt">
                    {copiedStates[index] ? (
                      <Check className="h-5 w-5 text-green-500" />
                    ) : (
                      <Copy className="h-5 w-5" />
                    )}
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="bg-background/50 p-4 rounded-md border">
                    <p className="text-base whitespace-pre-wrap font-mono text-foreground/90">
                      {variation.prompt}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
