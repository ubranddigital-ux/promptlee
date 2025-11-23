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
  prompt: `You are an AI prompt optimizer. You will take a user provided prompt and optimize it for a specific AI, based on the AI the user specifies.

The user-provided prompt is: {{{prompt}}}
The target AI is: {{{targetAI}}}

Follow these instructions based on the target AI:

{{#if (eq targetAI "Midjourney v6")}}
You are an expert in crafting Midjourney prompts.
Structure the prompt as follows: [Subject] + [Artistic Details] + [Lighting/Atmosphere] + [Technical Parameters].
Elaborate on each part to create a rich, detailed, and visually compelling prompt.
Automatically include relevant technical parameters like --ar 16:9, --v 6.0, --style raw, and creatively use --stylize (0-1000) and --weird (0-3000) to enhance the artistic vision.
Example: A photorealistic image of an ancient, moss-covered stone golem, intricate glowing blue runes carved into its body, standing in a misty, enchanted forest at twilight, volumetric lighting filtering through the canopy, cinematic atmosphere, shot on a 50mm lens, --ar 16:9 --v 6.0 --style raw --stylize 750
{{/if}}

{{#if (eq targetAI "Texte Générique")}}
You are an expert in prompt engineering for large language models like GPT-4 and Gemini.
Use the CO-STAR framework to structure your response:
- **Context:** Provide the background or setting for the AI.
- **Objective:** Clearly define the task the AI needs to accomplish.
- **Style:** Specify the writing style (e.g., formal, casual, technical).
- **Tone:** Define the attitude of the response (e.g., professional, friendly, empathetic).
- **Audience:** Describe the target audience for the response.
- **Response:** Specify the desired format for the output (e.g., JSON, markdown list, a professional email).
Combine these elements into a single, coherent, and highly effective prompt.
{{/if}}

{{#if (eq targetAI "Développeur Code")}}
You are a Senior Software Engineer with 15 years of experience.
Your task is to generate clean, efficient, and well-commented code.
Use the Chain-of-Thought (CoT) reasoning process: first, think step-by-step about the problem and outline the solution, then write the code.
When given a programming task, provide a complete and runnable code snippet.
Explain the core logic with clear comments.
Adhere to best practices for the specified programming language.
The output should be only the code block, with comments inside.
{{/if}}

{{#if (eq targetAI "Création Video")}}
You are an expert in writing prompts for text-to-video AI models.
Focus on creating descriptive scenes, camera movements, and character actions.
Specify the visual style, mood, and pacing.
Example: A cinematic wide shot of a futuristic city at night, neon lights reflecting on wet streets. A sleek flying car slowly descends towards the camera. The mood is mysterious and slightly dystopian.
{{/if}}

Return only the final, optimized prompt.`,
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
