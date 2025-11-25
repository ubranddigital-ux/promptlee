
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
      throw new Error("No valid JSON object found in the response.");
    }
    
    const jsonResponse = JSON.parse(cleanedText);
    
    // The new system prompt returns a different structure.
    // We need to adapt it to the expected `OptimizedPromptOutput` format.
    // The v3.4 prompt is designed to produce ONE expert prompt, not 5 variations.
    // We will create the 5 variations based on the single optimized prompt.
    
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
