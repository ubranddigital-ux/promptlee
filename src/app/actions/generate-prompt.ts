'use server';

import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";
import { ASTRA_SYSTEM_INSTRUCTION } from "./system-instructions";

type OptimizePromptInput = {
  prompt: string;
  targetAI: "Midjourney v6" | "DALL·E 3 / 4" | "Flux.1 / Flux Schnell" | "Stable Diffusion XL" | "Ideogram" | "Firefly" | "Playground v2";
};

type PromptVariation = {
  title: string;
  prompt_text: string;
};

export type OptimizedPromptOutput = {
  variations: PromptVariation[];
};

export async function optimizePrompt(input: OptimizePromptInput): Promise<OptimizedPromptOutput> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY environment variable is not set.");
  }
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash-latest",
  });
  
  const generationConfig = {
    temperature: 0.7,
    topP: 1,
    topK: 1,
    maxOutputTokens: 2048,
    responseMimeType: "application/json",
  };

  const safetySettings = [
    {
      category: HarmCategory.HARM_CATEGORY_HARASSMENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
  ];

  const userPrompt = `Cible: ${input.targetAI}\nPrompt: ${input.prompt}`;

  const result = await model.generateContent({
    contents: [{ role: "user", parts: [{ text: userPrompt }] }],
    systemInstruction: {
      role: "model",
      parts: [{ text: ASTRA_SYSTEM_INSTRUCTION }],
    },
    generationConfig,
    safetySettings,
  });

  const response = result.response;
  const jsonResponse = JSON.parse(response.text());

  return jsonResponse as OptimizedPromptOutput;
}
