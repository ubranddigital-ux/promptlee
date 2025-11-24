
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BrainCircuit, Search, Copy, Check } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-brand-dark text-gray-200">
      <div className="absolute inset-0 -z-10 h-full w-full bg-transparent bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(12,166,12,.3),rgba(255,255,255,0))]"></div>
      
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full pt-48 pb-24 md:pt-60 md:pb-40">
          <div className="container grid lg:grid-cols-2 gap-12 px-6">
              <div className="flex flex-col justify-center space-y-6">
                <div className="space-y-4">
                   <div className="inline-block rounded-full glass-card px-4 py-1.5 text-sm font-medium text-lime-300">
                    <span className="relative flex h-2 w-2 mr-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-500"></span>
                    </span>
                    Disponible pour vos projets
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white">
                    Finis les prompts ratés. Bienvenue dans l&apos;ère de la Création AI <span className="acid-gradient-text">Parfaite.</span>
                  </h1>
                  <p className="max-w-[600px] text-gray-400 md:text-xl">
                    PromptMaster optimise vos commandes Texte, Image et Code pour les modèles les plus avancés en utilisant des frameworks d&apos;experts.
                  </p>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button asChild size="lg" className="acid-button font-bold text-lg px-8 py-6">
                    <Link href="/tool">Démarrer Gratuitement</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="font-bold text-lg border-white/20 bg-white/5 hover:bg-white/10 hover:text-white px-8 py-6">
                    <Link href="#features">Voir les Fonctionnalités</Link>
                  </Button>
                </div>
              </div>
              <div className="relative flex items-center justify-center">
                <div className="absolute -top-10 -left-10 w-48 h-48 bg-emerald-900/50 rounded-full blur-3xl animate-float"></div>
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-lime-900/40 rounded-full blur-3xl animate-float [animation-delay:-1.5s]"></div>
                
                <div className="relative glass-card w-full max-w-md p-6 border-white/10">
                  <div className="text-gray-400 text-sm mb-4 font-mono">// Votre Idée de Prompt</div>
                  <p className="text-white text-lg">Un astronaute surfant sur une vague galactique, style vaporwave, couleurs néon...</p>
                  
                  <div className="animate-float [animation-delay:-0.5s] absolute -top-12 -left-20 glass-card p-3 w-48">
                    <p className="text-lime-300 text-xs font-bold mb-1">Framework CO-STAR</p>
                    <p className="text-white/70 text-xs leading-tight">Context, Objective, Style, Tone, Audience, Response</p>
                  </div>
                  
                   <div className="animate-float [animation-delay:-1s] absolute -bottom-16 -right-12 glass-card p-3 w-56">
                    <p className="text-lime-300 text-xs font-bold mb-1">Prompt Final Optimisé</p>
                    <p className="text-white/70 text-xs leading-tight">Photorealistic masterpiece, an astronaut riding a colossal wave of swirling nebulae...</p>
                  </div>

                  <div className="animate-float [animation-delay:-2s] absolute bottom-16 -left-24 glass-card p-3 w-40">
                    <p className="text-lime-300 text-xs font-bold mb-1">Grounding Google</p>
                    <p className="text-white/70 text-xs leading-tight">Infos sourcées en temps réel pour la précision</p>
                  </div>
                </div>
              </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-20 md:py-32">
          <div className="container px-6">
            <div className="max-w-xl mb-12">
              <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl">Une famille d&apos;outils conçue pour la performance.</h2>
              <p className="mt-4 text-gray-400">Chaque fonctionnalité est pensée pour maximiser la qualité de vos créations, sans effort.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="glass-card p-8 space-y-4">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-lime-400/10 border border-lime-400/20">
                  <BrainCircuit className="h-6 w-6 text-lime-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Expertise Intégrée</h3>
                <p className="text-gray-400">Intègre des frameworks de prompting avancés (CO-STAR, RTF) pour structurer vos idées comme un expert.</p>
              </div>
              <div className="glass-card p-8 space-y-4">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-lime-400/10 border border-lime-400/20">
                  <Search className="h-6 w-6 text-lime-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Précision Augmentée</h3>
                <p className="text-gray-400">Ancre les prompts dans la réalité en intégrant des données pertinentes issues de la recherche Google.</p>
              </div>
              <div className="glass-card p-8 space-y-4">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-lime-400/10 border border-lime-400/20">
                  <Copy className="h-6 w-6 text-lime-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Simplicité Radicale</h3>
                <p className="text-gray-400">Obtenez des variations de prompts prêtes à l'emploi et copiez-les en un seul clic pour une utilisation instantanée.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="w-full py-20 md:py-32">
          <div className="container text-center">
              <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Nous croyons que la création IA ne devrait pas être une loterie.</h2>
                <p className="text-gray-400 text-lg">Passez au niveau supérieur. Arrêtez de deviner, commencez à créer avec une précision chirurgicale.</p>
                <div className="flex justify-center">
                   <Button asChild size="lg" className="acid-button font-bold text-lg px-8 py-6 w-full sm:w-auto">
                    <Link href="/tool">Démarrer Gratuitement</Link>
                  </Button>
                </div>
              </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
