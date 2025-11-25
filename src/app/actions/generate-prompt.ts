'use server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { SYSTEM_INSTRUCTION_V3_4_INTERNAL } from './system-instructions';

export type OptimizedPromptInput = {
  prompt: string;
  targetAI: string;
};

export type OptimizedPromptOutput = {
  variations: Array<{
    title: string;
    prompt_text: string;
  }>;
};

// Initialize the Google Generative AI client
if (!process.env.GEMINI_API_KEY) {
  throw new Error('GEMINI_API_KEY environment variable is not set.');
}
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function optimizePrompt(input: OptimizedPromptInput): Promise<OptimizedPromptOutput> {
  const modelName = process.env.GEMINI_MODEL_NAME || 'gemini-1.5-pro';
  const model = genAI.getGenerativeModel({
    model: modelName,
    systemInstruction: {
      role: 'model',
      parts: [{ text: SYSTEM_INSTRUCTION_V3_4_INTERNAL }],
    },
    tools: [{
      "googleSearch": {
        "resultCount": 5
      }
    }]
  });

  const chat = model.startChat();

  const userMessage = `
    User Prompt: "${input.prompt}"
    Target Model/Platform: "${input.targetAI}"
  `;

  try {
    const result = await chat.sendMessage(userMessage);
    const response = result.response;
    const text = response.text();
    
    // Sanitize the response to ensure it's valid JSON
    let cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();

    // Find the start and end of the JSON object
    const startIndex = cleanedText.indexOf('{');
    const endIndex = cleanedText.lastIndexOf('}');
    
    if (startIndex !== -1 && endIndex !== -1 && endIndex > startIndex) {
      cleanedText = cleanedText.substring(startIndex, endIndex + 1);
    } else {
      // If no JSON is found, let's try to see if it's a raw prompt string
      // This can happen if the model fails to produce JSON.
      // We will wrap it in the expected JSON structure.
      console.warn("Warning: Model did not return a JSON object. Wrapping the response.");
      const fallbackPrompt = cleanedText.trim();
      return {
        variations: [
          {
            title: "V1 – Version Optimisée (Fallback)",
            prompt_text: fallbackPrompt
          },
          {
            title: "V2 – Variation Photographique",
            prompt_text: `photorealistic, realistic, detailed, high resolution, ${fallbackPrompt}`
          },
          {
            title: "V3 – Variation Cinématique",
            prompt_text: `cinematic, movie still, dramatic lighting, ${fallbackPrompt}`
          },
          {
            title: "V4 – Variation Artistique (Aquarelle)",
            prompt_text: `watercolor painting, artistic, vibrant, ${fallbackPrompt}`
          },
          {
            title: "V5 – Variation Créative (Futuriste)",
            prompt_text: `futuristic, sci-fi, high-tech, ${fallbackPrompt}`
          }
        ]
      }
    }
    
    const jsonResponse = JSON.parse(cleanedText);

    // The new system prompt returns a different structure.
    // We need to adapt it to the expected `OptimizedPromptOutput` format.
    const optimizedPrompt = jsonResponse.optimized_prompt;

    const variations = [
      {
        title: "V1 – Version Optimisée",
        prompt_text: optimizedPrompt,
      },
      {
        title: "V2 – Variation Photographique",
        prompt_text: `photorealistic, realistic, detailed, high resolution, ${optimizedPrompt}`,
      },
      {
        title: "V3 – Variation Cinématique",
        prompt_text: `cinematic, movie still, dramatic lighting, ${optimizedPrompt}`,
      },
      {
        title: "V4 – Variation Artistique (Aquarelle)",
        prompt_text: `watercolor painting, artistic, vibrant, ${optimizedPrompt}`,
      },
      {
        title: "V5 – Variation Créative (Futuriste)",
        prompt_text: `futuristic, sci-fi, high-tech, ${optimizedPrompt}`,
      },
    ];

    return { variations };
    
  } catch (error: any) {
    console.error("Error optimizing prompt:", error);
    throw new Error(`Failed to optimize prompt. Details: ${error.message}`);
  }
}
