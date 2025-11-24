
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
    const variationRegex = /(V\d+\s*–\s*.*)/g;
    const parts = text.trim().split(variationRegex).filter(part => part.trim() !== '');
  
    if (parts.length <= 1) {
      return text.trim() ? [{ title: "Prompt Optimisé", prompt: text.trim() }] : [];
    }
  
    const variations: PromptVariation[] = [];
    for (let i = 0; i < parts.length; i += 2) {
      const title = parts[i].trim();
      const prompt = parts[i + 1] ? parts[i + 1].trim() : '';
      if (title && prompt) {
        variations.push({ title, prompt });
      }
    }
  
    // Fallback if regex fails
    if (variations.length === 0 && text.trim()) {
        return [{ title: 'Prompt Optimisé', prompt: text.trim() }];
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
