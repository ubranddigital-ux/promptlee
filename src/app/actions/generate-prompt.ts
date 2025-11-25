
'use server';
import { getVertexAI } from 'firebase/vertex-ai-preview';
import { SYSTEM_INSTRUCTION_V3_4_INTERNAL } from './system-instructions';

// ##################################################################
// UTILITY FUNCTIONS (Adapted from user's utils.ts)
// ##################################################################

/**
 * Dedupes snippets to avoid redundant information.
 * @param snippets - Array of strings from web research.
 * @param limit - Max number of snippets to return.
 * @returns A deduplicated and limited array of snippets.
 */
function dedupeSnippets(snippets: string[], limit = 8): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const s of snippets) {
    const norm = s.trim().toLowerCase().replace(/\s+/g, " ");
    if (!seen.has(norm)) {
      seen.add(norm);
      out.push(s.trim());
      if (out.length >= limit) break;
    }
  }
  return out;
}

/**
 * Builds the final user message for the optimization model, including web context.
 * @param userInput - The original user prompt.
 * @param research - The summary and snippets from the web research step.
 * @returns A formatted string to be sent to the optimizer.
 */
function buildEnrichedUserMessage(userInput: string, research: { summary: string; snippets: string[] }) {
  const topSnippets = dedupeSnippets(research.snippets || [], 8);
  
  const messageParts = [
    "### WEB RESEARCH SUMMARY",
    research.summary || "No summary available.",
    "",
    "### SNIPPETS",
    ...topSnippets.map((s, i) => `${i + 1}. ${s}`),
    "",
    "### ORIGINAL USER REQUEST",
    userInput,
    "",
    "### INSTRUCTIONS FOR THE OPTIMIZER",
    "- Use the system instruction provided via the system role.",
    "- Incorporate the snippets into production-ready prompt text.",
    "- Output RAW JSON following the schema: { optimized_prompt, optimization_report }.",
  ];
  
  return messageParts.join("\n");
}

/**
 * Validates that the response from the LLM matches the expected JSON structure.
 * @param obj - The parsed JSON object from the model.
 * @returns True if the object is valid, false otherwise.
 */
function validateOptimizedResponse(obj: any): obj is OptimizedPromptOutput {
  if (!obj || typeof obj !== "object") return false;
  
  // Check for the main prompt
  if (typeof obj.optimized_prompt !== "string") return false;
  
  // Check for the report object
  if (!obj.optimization_report || typeof obj.optimization_report !== "object") return false;
  
  // Check for keys within the report
  const requiredReportKeys = ["clarity_context", "role_tone", "output_format", "technique_used"];
  for (const key of requiredReportKeys) {
    if (typeof obj.optimization_report[key] !== "string") return false;
  }
  
  return true;
}


// ##################################################################
// TYPES AND MAIN ACTION
// ##################################################################

export type OptimizedPromptInput = {
  prompt: string;
  targetAI: string;
};

// This is the expected final JSON structure from the optimizer
export type OptimizedPromptOutput = {
  optimized_prompt: string;
  optimization_report: {
    clarity_context: string;
    role_tone: string;
    output_format: string;
    technique_used: string;
  };
  variations: {
      title: string;
      prompt_text: string;
  }[];
};

/**
 * Main server action to optimize a user's prompt.
 * It now includes a web search step to enrich the context before optimization.
 */
export async function optimizePrompt(input: OptimizedPromptInput): Promise<OptimizedPromptOutput> {
  const modelName = process.env.GEMINI_MODEL_NAME || 'gemini-1.5-pro';
  
  const vertexAI = getVertexAI();

  // Configure the model to use Google Search
  const model = vertexAI.getGenerativeModel({
    model: modelName,
    systemInstruction: {
      role: 'model',
      parts: [{ text: SYSTEM_INSTRUCTION_V3_4_INTERNAL }],
    },
    tools: [{
      "googleSearch": {}
    }]
  });

  const chat = model.startChat();
  
  // A. Perform Web Research
  let researchResult = {
    summary: `User wants to create a prompt for the target platform: ${input.targetAI}`,
    snippets: [`Target platform is ${input.targetAI}`]
  };

  try {
    const researchPrompt = `[You are a web research assistant. For the topic: "${input.prompt}", search public sources and return a JSON object:
{
  "summary": "<2-4 sentence synthesis of best practices>",
  "snippets": ["short actionable tip 1", "tip 2", ...],
  "recommended_aspect_ratios": [{"label":"phone wallpaper","ratio":"9:16"}, ...]
}
Focus on production-ready tips: camera/lens suggestions, composition rules, lighting, negative prompts, style examples, common parameters (e.g., Midjourney flags). Do NOT include raw URLs. Output only JSON.]`;
    const researchAPIResult = await chat.sendMessage(researchPrompt);
    const researchText = researchAPIResult.response.text();
    // In a real scenario, you'd parse this text to extract summary and snippets.
    // For this implementation, we'll use the text as a summary.
    researchResult.summary = researchText;
  } catch (error) {
    console.warn("Web research call failed. Using fallback context.", error);
    // Fallback if the search call fails
     researchResult = {
      summary: `No web research available; using safe defaults for: ${input.prompt}`,
      snippets: [
        `Use explicit subject descriptors (e.g., 'flying tabby cat, mid-air, dynamic pose')`,
        `Specify camera: '50mm, shallow depth of field'`,
        `Default Midjourney params: --style raw --stylize 250`,
        `Aspect ratio: 9:16 for phone, 16:9 for cinematic`
      ]
    };
  }

  // B. Build the final message for the optimizer
  const userMessage = buildEnrichedUserMessage(input.prompt, researchResult);

  // C. Call the model for the final optimization
  try {
    const result = await chat.sendMessage(userMessage);
    const response = result.response;
    const text = response.text();
    
    // Sanitize the response to ensure it's valid JSON
    let cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();

    // Find the start and end of the JSON object
    const startIndex = cleanedText.indexOf('{');
    const endIndex = cleanedText.lastIndexOf('}');
    
    if (startIndex === -1 || endIndex === -1 || endIndex <= startIndex) {
        throw new Error("Model did not return a valid JSON object.");
    }
      
    cleanedText = cleanedText.substring(startIndex, endIndex + 1);
    
    const jsonResponse = JSON.parse(cleanedText);

    if (!validateOptimizedResponse(jsonResponse)) {
        console.warn("Validation failed for model response:", jsonResponse);
        throw new Error("Model response did not match the expected format after parsing.");
    }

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

    // Although the function now returns the full valid object, the frontend
    // is currently expecting the `variations` structure.
    // We will return the variations for now to avoid breaking the UI.
    return { ...jsonResponse, variations };
    
  } catch (error: any) {
    console.error("Error optimizing prompt:", error);
    // Provide a more descriptive error message
    throw new Error(`Failed to optimize prompt. Details: ${error.message}`);
  }
}
