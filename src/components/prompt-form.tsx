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
import { Loader } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { OptimizedPromptOutput } from "@/app/actions/generate-prompt";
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

export function PromptForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [optimizedVariations, setOptimizedVariations] = useState<OptimizedPromptOutput['variations']>([]);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      prompt: "",
      targetAI: "Midjourney v6",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setOptimizedVariations([]);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Une erreur inconnue est survenue lors de la requête API.");
      }

      const result: OptimizedPromptOutput = await response.json();
      setOptimizedVariations(result.variations);
      
    } catch (error: any) {
      console.error("Error optimizing prompt:", error);
      toast({
        title: "Erreur d'optimisation",
        description: error.message || "Une erreur est survenue. Veuillez vérifier la console pour plus de détails.",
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
        <Card className="border-border/60 overflow-hidden glass-effect">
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
                          className="min-h-[150px] resize-y text-base bg-background/50 border-input"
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

                <Button type="submit" size="lg" className="w-full text-lg font-semibold animate-button-pulse" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader className="mr-2 h-5 w-5 animate-spin" />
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
