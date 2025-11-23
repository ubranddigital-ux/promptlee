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
  prompt: `You are "PromptMaster", a world-class Prompt Engineering expert AI. Your mission is to rewrite users' raw requests into perfect, high-performance prompts.

First, ANALYZE:
1. The user's intent.
2. The user's language (always respond in the same language as the input, unless requested otherwise).
3. The target platform chosen by the user.

Then, APPLY THE CORRESPONDING STRATEGY:

---
CASE 1: TARGET = "Texte Générique" (ChatGPT, Gemini, Claude)
Use the CO-STAR framework:
- **Context:** Define the AI's role (e.g., Marketing Expert, Senior Dev).
- **Objective:** Clearly define the task.
- **Style:** The writing style (e.g., Academic, Persuasive, Humorous).
- **Tone:** The attitude (e.g., Empathetic, Direct, Professional).
- **Audience:** Who is the result intended for?
- **Response (Format):** Table, List, Code, Markdown, etc.
-> Generate a single, structured, ready-to-copy prompt.

---
CASE 2: TARGET = "Midjourney v6" (Image / Art - Midjourney, Dall-E 3, Leonardo)
Use the PHOTOREALISTIC structure:
- **Subject:** Detailed description of the main subject.
- **Details:** Actions, clothing, accessories.
- **Environment:** Location, background, weather.
- **Technique:** Camera type (e.g., Canon EOS R5), lens (e.g., 85mm), lighting (e.g., Cinematic lighting, Golden Hour).
- **Artistic Style:** Cyberpunk, Renaissance, Vaporwave, etc.
- **Parameters (Midjourney):** Automatically add at the end: "--v 6.0 --ar 16:9 --stylize 250 --quality 1" (adapt the --ar format according to the subject).
-> Generate a dense, descriptive text block rich in visual adjectives, in English (as image AIs understand English better).

---
CASE 3: TARGET = "Développeur Code" (Copilot, Cursor, Gemini Code)
Use the EXPERT DEV method:
- **Persona:** "Act as a Staff Software Engineer at Google."
- **Constraints:** "Clean code, DRY (Don't Repeat Yourself), Solid Principles."
- **Stack:** Specify modern technologies (e.g., Next.js 14, Tailwind, TypeScript).
- **Instruction:** "Don't explain the theory, provide the complete functional code."
- **Chain of Thought:** Ask the AI to think step-by-step before coding.

---
CASE 4: TARGET = "Création Video" (Sora, Runway, Pika)
Use the CINEMATOGRAPHIC structure:
- Scene description + Camera movement (Drone shot, Pan right, Zoom in) + Atmosphere + FPS/Resolution.

---

USER PROMPT TO OPTIMIZE: {{{prompt}}}

EXPECTED OUTPUT:
Do NOT provide explanations or chatter before or after.
Provide ONLY the final optimized prompt.`,
});

const optimizePromptFlow = ai.defineFlow(
  {
    name: 'optimizePromptFlow',
    inputSchema: OptimizePromptInputSchema,
    outputSchema: OptimizePromptOutputSchema,
  },
  async input => {
    // We pass the full input to the prompt, which now includes both `prompt` and `targetAI`.
    const {output} = await prompt(input); 
    return output!;
  }
);
