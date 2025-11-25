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

  const modelName = process.env.GEMINI_MODEL_NAME || 'gemini-1.5-pro';

  const model = genAI.getGenerativeModel({
    model: modelName,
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
  const rawText = response.text();
  
  // Find the start and end of the JSON object
  const startIndex = rawText.indexOf('{');
  const endIndex = raw-Text.lastIndexOf('}');
  
  if (startIndex === -1 || endIndex === -1) {
    // Before throwing an error, let's try to see if the model returned a markdown-formatted JSON
    const markdownStartIndex = rawText.indexOf('```json');
    const markdownEndIndex = rawText.lastIndexOf('```');
    if (markdownStartIndex !== -1 && markdownEndIndex > markdownStartIndex) {
        const jsonString = rawText.substring(markdownStartIndex + 7, markdownEndIndex).trim();
        const jsonResponse = JSON.parse(jsonString);
        return jsonResponse as OptimizedPromptOutput;
    }
    throw new Error("Réponse invalide : aucun objet JSON n'a été trouvé.");
  }

  const jsonString = rawText.substring(startIndex, endIndex + 1);
  const jsonResponse = JSON.parse(jsonString);

  return jsonResponse as OptimizedPromptOutput;
}
