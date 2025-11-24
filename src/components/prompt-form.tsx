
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
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { optimizePrompt } from "@/app/actions/generate-prompt";
import { OptimizationTerminal } from "@/components/optimization-terminal";
import { ModelSelect } from "@/components/model-select";
import { OptimizedPromptDisplay } from "@/components/optimized-prompt-display";

const FormSchema = z.object({
  prompt: z.string().min(10, {
    message: "Le prompt doit contenir au moins 10 caractères.",
  }),
  targetAI: z.string(),
});

type FormValues = z.infer<typeof FormSchema>;

type PromptVariation = {
  title: string;
  prompt: string;
};

export function PromptForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [optimizedVariations, setOptimizedVariations] = useState<PromptVariation[]>([]);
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
      // @ts-ignore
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
  
  return (
    <>
      <OptimizationTerminal isLoading={isLoading} />
      <div className="space-y-8">
        <Card className="border-border/60 overflow-hidden">
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="prompt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-medium">Votre Idée de Prompt</FormLabel>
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
                       <ModelSelect
                        value={field.value}
                        onChange={field.onChange}
                      />
                       <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" className="w-full text-lg font-semibold animate-glow shadow-primary" disabled={isLoading}>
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
        
        {!isLoading && optimizedVariations.length > 0 && (
          <OptimizedPromptDisplay variations={optimizedVariations} />
        )}
      </div>
    </>
  );
}
