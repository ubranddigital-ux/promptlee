
import {NextRequest, NextResponse} from 'next/server';
import { SYSTEM_INSTRUCTION_V3_4_INTERNAL } from '@/app/actions/system-instructions';

// ##################################################################
// TYPES ET FONCTION PRINCIPALE
// ##################################################################

export type OptimizedPromptInput = {
  prompt: string;
  targetAI: string;
};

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
 * Validates that the response from the LLM matches the expected JSON structure.
 */
function validateOptimizedResponse(obj: any): obj is OptimizedPromptOutput {
  if (!obj || typeof obj !== 'object') return false;
  if (typeof obj.optimized_prompt !== 'string') return false;
  if (!obj.optimization_report || typeof obj.optimization_report !== 'object') return false;
  const requiredReportKeys = ["clarity_context", "role_tone", "output_format", "technique_used"];
  for (const key of requiredReportKeys) {
    if (typeof obj.optimization_report[key] !== 'string') return false;
  }
  return true;
}

/**
 * Dedupes snippets to avoid redundant information.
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
 * Main server action to optimize a user's prompt.
 */
async function optimizePrompt(input: OptimizedPromptInput): Promise<OptimizedPromptOutput> {
  const modelName = process.env.GEMINI_MODEL_NAME || 'gemini-1.5-pro';
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("La variable d'environnement GEMINI_API_KEY n'est pas définie.");
  }
  
  const researchPrompt = `[You are a web research assistant. For the topic: "${input.prompt}", search public sources and return a JSON object:
{
  "summary": "<2-4 sentence synthesis of best practices>",
  "snippets": ["short actionable tip 1", "tip 2", ...],
  "recommended_aspect_ratios": [{"label":"phone wallpaper","ratio":"9:16"}, ...]
}
Focus on production-ready tips: camera/lens suggestions, composition rules, lighting, negative prompts, style examples, common parameters (e.g., Midjourney flags). Do NOT include raw URLs. Output only JSON.]`;

  const userMessage = buildEnrichedUserMessage(input.prompt, {
      summary: `No web research available; using safe defaults for: ${input.prompt}`,
      snippets: [
        `Target platform is ${input.targetAI}`,
        `Use explicit subject descriptors (e.g., 'flying tabby cat, mid-air, dynamic pose')`,
        `Specify camera: '50mm, shallow depth of field'`,
        `Default Midjourney params: --style raw --stylize 250`,
        `Aspect ratio: 9:16 for phone, 16:9 for cinematic`
      ]
  });

  try {
    const apiEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
    
    const requestBody = {
      "systemInstruction": {
        "parts": [{ "text": SYSTEM_INSTRUCTION_V3_4_INTERNAL }]
      },
      "contents": [{
        "role": "user",
        "parts": [{ "text": userMessage }]
      }],
      "generationConfig": {
        "responseMimeType": "application/json",
        "temperature": 0.5
      },
       "tools": [{
        "googleSearch": {}
      }]
    };
    
    const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
        const errorBody = await response.text();
        console.error("API Error Response:", errorBody);
        throw new Error(`L'API Google a répondu avec le statut ${response.status}.`);
    }

    const responseData = await response.json();
    const text = responseData.candidates[0].content.parts[0].text;
    
    let cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const startIndex = cleanedText.indexOf('{');
    const endIndex = cleanedText.lastIndexOf('}');
    
    if (startIndex === -1 || endIndex === -1 || endIndex <= startIndex) {
        throw new Error("Le modèle n'a pas retourné un objet JSON valide.");
    }
      
    cleanedText = cleanedText.substring(startIndex, endIndex + 1);
    
    const jsonResponse = JSON.parse(cleanedText);

    if (!validateOptimizedResponse(jsonResponse)) {
        console.warn("La validation a échoué pour la réponse du modèle:", jsonResponse);
        throw new Error("La réponse du modèle ne correspondait pas au format attendu après l'analyse.");
    }

    const optimizedPrompt = jsonResponse.optimized_prompt;
    const variations = [
      { title: "V1 – Version Optimisée", prompt_text: optimizedPrompt },
      { title: "V2 – Variation Photographique", prompt_text: `photorealistic, realistic, detailed, high resolution, ${optimizedPrompt}` },
      { title: "V3 – Variation Cinématique", prompt_text: `cinematic, movie still, dramatic lighting, ${optimizedPrompt}` },
      { title: "V4 – Variation Artistique (Aquarelle)", prompt_text: `watercolor painting, artistic, vibrant, ${optimizedPrompt}` },
      { title: "V5 – Variation Créative (Futuriste)", prompt_text: `futuristic, sci-fi, high-tech, ${optimizedPrompt}` },
    ];

    return { ...jsonResponse, variations };
    
  } catch (error: any) {
    console.error("Erreur lors de l'optimisation du prompt:", error);
    throw new Error(`Échec de l'optimisation du prompt. Détails: ${error.message}`);
  }
}


/**
 * Gère les requêtes POST pour optimiser un prompt.
 * @param req - L'objet de la requête Next.js.
 * @returns Une réponse JSON avec le prompt optimisé ou une erreur.
 */
export async function POST(req: NextRequest) {
  // CORS Headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  try {
    const body = await req.json();
    const {prompt, targetAI} = body;

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json({error: 'Le champ "prompt" est manquant ou invalide.'}, {status: 400, headers});
    }
    if (!targetAI || typeof targetAI !== 'string') {
      return NextResponse.json({error: 'Le champ "targetAI" est manquant ou invalide.'}, {status: 400, headers});
    }

    // Appelle la logique d'optimisation existante.
    const result = await optimizePrompt({
      prompt,
      targetAI,
    });

    // Renvoie le résultat avec succès.
    return NextResponse.json(result, {status: 200, headers});
  } catch (err: any) {
    console.error('[API /api/generate] Erreur:', err);
    return NextResponse.json(
      {error: err.message || 'Une erreur interne est survenue.'},
      {status: 500, headers}
    );
  }
}

/**
 * Gère les requêtes OPTIONS pour le preflight CORS.
 * @returns Une réponse vide avec les en-têtes CORS.
 */
export async function OPTIONS() {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
  return new NextResponse(null, {status: 204, headers});
}
