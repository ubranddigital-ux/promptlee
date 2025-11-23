'use server';

/**
 * @fileOverview Optimizes a user-provided prompt for a specific AI target using GenAI.
 *
 * - optimizePromptWithLLM - A function that optimizes the prompt based on the selected AI target.
 * - OptimizePromptInput - The input type for the optimizePromptWithLLM function.
 * - OptimizePromptOutput - The return type for the optimizePromptWithLLM function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizePromptInputSchema = z.object({
  prompt: z.string().describe('The user-provided prompt to be optimized.'),
  targetAI: z
    .enum([
      'Texte Générique',
      'Midjourney v6',
      'Développeur Code',
      'Création Video',
    ])
    .describe('The target AI for which the prompt should be optimized.'),
});
export type OptimizePromptInput = z.infer<typeof OptimizePromptInputSchema>;

const OptimizePromptOutputSchema = z.object({
  optimizedPrompt: z.string().describe('The optimized prompt for the target AI.'),
});
export type OptimizePromptOutput = z.infer<typeof OptimizePromptOutputSchema>;

export async function optimizePromptWithLLM(input: OptimizePromptInput): Promise<OptimizePromptOutput> {
  return optimizePromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizePromptPrompt',
  input: {schema: OptimizePromptInputSchema},
  output: {schema: OptimizePromptOutputSchema},
  prompt: `You are an AI prompt optimizer. You will take a user provided prompt and optimize it for a specific AI, based on the AI the user specifies. The user-provided prompt is: {{{prompt}}}. The target AI is: {{{targetAI}}}. Return the optimized prompt. Focus on providing more detail and specific requests for the target AI. If target AI is "Midjourney v6", focus on visual language and artistic direction. If target AI is "Développeur Code", focus on precise instructions and desired output format. If target AI is "Création Video", focus on descriptive scenes and camera movements. If target AI is "Texte Générique", focus on improving clarity, conciseness and overall effectiveness of the prompt.`,
});

const optimizePromptFlow = ai.defineFlow(
  {
    name: 'optimizePromptFlow',
    inputSchema: OptimizePromptInputSchema,
    outputSchema: OptimizePromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
