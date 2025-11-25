'use server';

import {NextRequest, NextResponse} from 'next/server';
import {optimizePrompt} from '@/app/actions/generate-prompt';

// Configure la durée maximale d'exécution pour cette fonction serverless.
export const maxDuration = 30;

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

    // Appelle la logique d'optimisation existante (équivalent de runFullPipeline).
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
