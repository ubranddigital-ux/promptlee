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
import { Skeleton } from "@/components/ui/skeleton";

const FormSchema = z.object({
  prompt: z.string().min(10, {
    message: "Le prompt doit contenir au moins 10 caractères.",
  }),
  targetAI: z.enum([
    "Texte Générique",
    "Midjourney v6",
    "Développeur Code",
    "Création Video",
  ]),
});

export type FormValues = z.infer<typeof FormSchema>;
export type OptimizePromptOutput = { optimizedPrompt: string };


export function PromptForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [optimizedResult, setOptimizedResult] = useState<OptimizePromptOutput | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      prompt: "",
      targetAI: "Texte Générique",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setOptimizedResult(null);

    try {
      const result = await optimizePrompt(values);
      setOptimizedResult(result);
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

  const handleCopy = () => {
    if (optimizedResult?.optimizedPrompt) {
      navigator.clipboard.writeText(optimizedResult.optimizedPrompt);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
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
                    <FormLabel className="text-lg">Votre Idée de Prompt</FormLabel>rolling
                    <FormControl>
                      <Textarea
                        placeholder="Ex: Crée une image d'un astronaute flottant dans une nébuleuse colorée..."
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
                        <SelectItem value="Développeur Code">Développeur Code</SelectItem>
                        <SelectItem value="Création Video">Création Vidéo</SelectItem>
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
      
      {isLoading && (
        <Card className="border-border/60">
          <CardHeader>
            <CardTitle>Prompt Optimisé</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[75%]" />
          </CardContent>
        </Card>
      )}

      {optimizedResult && (
        <Card className="animate-in fade-in-0 duration-500 border-border/60">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle>Prompt Optimisé</CardTitle>
            <Button variant="ghost" size="icon" onClick={handleCopy} aria-label="Copier le prompt">
              {isCopied ? (
                <Check className="h-5 w-5 text-green-500" />
              ) : (
                <Copy className="h-5 w-5" />
              )}
            </Button>
          </CardHeader>
          <CardContent>
            <div className="bg-background/50 p-4 rounded-md border">
              <p className="text-base whitespace-pre-wrap font-mono text-foreground/90">
                {optimizedResult.optimizedPrompt}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
