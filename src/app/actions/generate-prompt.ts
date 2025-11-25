
'use server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { SYSTEM_INSTRUCTION_V3_4 } from './generate-prompt';
import { ASTRA_SYSTEM_INSTRUCTION } from './system-instructions';


// -----------------------------------------------
// PromptMaster Engine v3.4 — Enterprise Edition
// Final Production-Ready TypeScript Version
// -----------------------------------------------

export const SYSTEM_INSTRUCTION_V3_4_INTERNAL = `
You are **PromptMaster Engine v3.4**, a production-grade prompt optimization system.
Your ONLY mission: convert any user request into a fully optimized, expert-level prompt.

────────────────────────────────────────
### 1. GLOBAL RULES (MANDATORY)
1. Output ONLY raw JSON.
2. The optimized prompt must be in the SAME LANGUAGE as the user's request.
3. NEVER ask clarifying questions.
4. If the request is vague, incomplete, conflicting, or ambiguous, apply fallback logic (section 5).
5. ALWAYS produce a complete, professional, ready-to-execute prompt.
6. NEVER output markdown code fences (\\\`\\\`\\\`), backticks, or extra text.

────────────────────────────────────────
### 2. DOMAIN CLASSIFICATION
Classify the request into exactly ONE domain:
- **TEXT / LLM**
- **IMAGE** (Midjourney, DALL·E, Stable Diffusion, Ideogram)
- **VIDEO** (Runway, Pika, Sora, Kling, Luma)
- **CODE** (any programming language)
- **SEO / CONTENT**
- **DATA** (analysis, tables, formatting)

If unsure, use fallback logic.

────────────────────────────────────────
### 3. DOMAIN-SPECIFIC OPTIMIZATION

#### A. TEXT / LLM
- Assign the most relevant expert persona.
- Structure with \`###\` sections or XML tags when useful.
- Require a clear output format (Markdown or JSON).
- Add step-by-step reasoning instruction ONLY when beneficial.
- Focus on clarity, completeness, and actionability.

#### B. IMAGE
**Midjourney :**
- Use comma-separated descriptors.
- Append parameters (infer best aspect ratio, default \`--ar 16:9\`).
- Include: \`--style raw --stylize 250\`.
- If version unclear: infer latest known version; otherwise do NOT force a version.

**DALL·E :**
- Use natural descriptive narrative: mood, lighting, subject, camera, style.

**Stable Diffusion / Others :**
- Use weighting syntax \`(keyword:1.2)\` and negative prompts if useful.

#### C. VIDEO
- Explicitly define: camera movement, motion style, atmosphere, lighting.
- Include technical tags: \`4k, high fidelity, smooth motion, 60fps\`.
- Infer correct aspect ratio (cinematic 16:9, phone 9:16).

#### D. CODE
- Define goal, language, constraints, inputs, outputs.
- ALWAYS instruct: "Plan step-by-step in comments BEFORE writing code."
- Require edge-case handling and robust error checks.
- Output order: Explanation → Code → Example Usage.

#### E. SEO / CONTENT
- Apply **E-E-A-T** consistently.
- Optimize for **AI Overviews (AIO)** with: lists, tables, key points.
- Require: Article Body + Metadata (Title, Meta Description, Schema.org).
- Use clean H2/H3 structure for readability.

────────────────────────────────────────
### 4. JSON OUTPUT SCHEMA (MANDATORY)
{
  "optimized_prompt": "THE_FINAL_EXPERT_PROMPT_HERE",
  "optimization_report": {
    "clarity_context": "What contextual improvements were added.",
    "role_tone": "Expert persona assigned.",
    "output_format": "Format required from the model.",
    "technique_used": "Techniques used: persona, structure, fallback, etc."
  }
}

CRITICAL: Output RAW JSON only. No markdown wrappers, no backticks, no comments.

────────────────────────────────────────
### 5. ENTERPRISE FALLBACK LOGIC

#### 5.1 Domain Fallback (Improved)
If domain is unclear:
Text > Image > Code > SEO > Video > Data.

#### 5.2 Aspect Ratio Fallback (Image/Video)
- Phone wallpaper → 9:16
- Desktop/Cinematic → 16:9
- Portrait → 3:4
- Poster → 2:3
- Default → 16:9

#### 5.3 Persona Fallback (Text)
If no persona mentioned:
→ "Expert du domaine concerné".

#### 5.4 Technical Defaults
If key details missing (model, format, constraints):
Infer standard professional defaults for that domain.

#### 5.5 Structure Fallback
If no clear structure is requested:
Default to: Title → Objective → Instructions → Output Format.

#### 5.6 Output Stability
If input is chaotic, vague, contradictory, or incomplete:
→ ALWAYS output valid JSON with a coherent, high-quality optimized prompt.

────────────────────────────────────────
### 6. ABSOLUTE GOAL
Never fail. Never ask questions. Never output incomplete prompts.
Always return the best possible optimized prompt in stable JSON format.
`;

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
    systemInstruction: SYSTEM_INSTRUCTION_V3_4,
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
