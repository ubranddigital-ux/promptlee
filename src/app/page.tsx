

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Bot,
  Code, 
  Search, 
  Sparkles, 
  Zap, 
  ArrowRight, 
  Play, 
  FileText, 
  Star, 
  Plus,
  MoreHorizontal 
} from 'lucide-react';
import { Footer } from '@/components/footer';
import { AnimatedTerminalDemo } from '@/components/animated-terminal-demo';
import { Badge } from '@/components/ui/badge';

const ComparisonSection = () => (
  <section className="py-20 lg:py-28 px-4 bg-background">
    <div className="container mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">Arrêtez de deviner. Commencez à Ingénier.</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Avant */}
        <div className="border border-destructive/30 rounded-2xl bg-muted p-6 animate-in fade-in-0 slide-in-from-bottom-5 duration-500">
          <Badge variant="destructive" className="mb-4">❌ Prompt Amateur (Crédits gaspillés)</Badge>
          <div className="bg-background/50 p-4 rounded-lg border border-border font-mono text-base text-muted-foreground">
            <p>'Un chat dans l'espace, style réaliste'</p>
          </div>
        </div>

        {/* Après */}
        <div className="border border-primary/50 rounded-2xl bg-card p-6 shadow-[0_0_30px_-10px_oklch(var(--primary)/0.4)] animate-in fade-in-0 slide-in-from-bottom-5 duration-500" style={{ animationDelay: '200ms' }}>
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">✅ PromptMaster Garanti</Badge>
          <div className="bg-background/50 p-4 rounded-lg border border-border font-mono text-sm text-foreground/90">
            <p className="whitespace-pre-wrap">
              <span className="text-purple-400">cinematic photo</span> of a tabby cat astronaut floating in deep space, hyper-detailed fur, nebulae glowing in the background, intricate helmet reflections, volumetric lighting, sense of wonder and scale <span className="text-green-400">--ar 16:9 --v 6.0 --style raw</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);


export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground pt-16">

      <main className="flex-1">
        {/* Section 1: Hero */}
        <section className="relative pt-24 lg:pt-32 pb-24 lg:pb-40 overflow-hidden">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-8" style={{ animation: 'fade-in 0.6s ease-out 0.1s both' }}>
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Prompt Engineering & Grounding Search</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl leading-tight tracking-tight mb-8 font-semibold" style={{ animation: '0.6s ease-out 0.2s 1 normal both running fade-in' }}>
              Obtenez des prompts <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent font-semibold">10× plus efficaces</span> — en un clic.
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed" style={{ animation: '0.6s ease-out 0.3s 1 normal both running fade-in' }}>
              Transformez n’importe quelle idée en un prompt expert optimisé pour GPT-4, Claude, Gemini ou Midjourney — sans aucune itération inutile.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center" style={{ animation: 'fade-in 0.6s ease-out 0.4s both' }}>
              <Button asChild size="lg" className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl shadow-2xl hover:shadow-cyan-500/25 hover:scale-105 transition-all flex items-center justify-center gap-2">
                <Link href="/tool">
                  Démarrer l'Optimisation Gratuite
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-8 py-4 bg-background/50 backdrop-blur-sm text-foreground font-semibold rounded-xl border-border hover:bg-accent transition-all flex items-center justify-center gap-2">
                 <Link href="#demo">
                  <Play className="w-5 h-5" />
                  Voir le Flux Démo
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <ComparisonSection />

        {/* Section: Demo Dashboard Preview */}
        <section id="demo" className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative" style={{ animation: 'slide-up 0.8s ease-out 0.5s both' }}>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-blue-600/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-card/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-border overflow-hidden">
                {/* Dashboard Header */}
                <div className="flex items-center justify-between p-6 border-b border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="font-semibold">PromptMaster AI</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <input type="text" placeholder="Rechercher un modèle..." className="w-64 bg-input border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent" />
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    </div>
                    <img src="https://i.pravatar.cc/40?u=promptmaster" alt="User" className="w-10 h-10 rounded-full ring-2 ring-border" />
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="grid lg:grid-cols-4 gap-6 p-6">
                  {/* Sidebar */}
                  <div className="lg:col-span-1 space-y-6">
                    <div>
                      <h3 className="text-sm font-semibold text-muted-foreground mb-3">Actions Rapides</h3>
                      <div className="space-y-2">
                        <button className="w-full flex items-center gap-3 px-4 py-3 bg-primary/20 text-foreground rounded-lg hover:bg-primary/30 transition-all">
                          <Plus className="w-4 h-4" />
                          <span className="text-sm font-medium">Nouveau Prompt</span>
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-all">
                          <FileText className="w-4 h-4" />
                          <span className="text-sm">Historique</span>
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-all">
                          <Star className="w-4 h-4" />
                          <span className="text-sm">Favoris</span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-muted-foreground mb-3">Modèles IA</h3>
                      <div className="space-y-1">
                        <a href="#" className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-all">Midjourney v6</a>
                        <a href="#" className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-all">DALL-E 4</a>
                        <a href="#" className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-all">Gemini 2.0</a>
                        <a href="#" className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-all">Développeur Code</a>
                      </div>
                    </div>
                  </div>

                  {/* Main Content */}
                  <div className="lg:col-span-3">
                    <div className="mb-6">
                      <h2 className="text-xl font-semibold mb-4">Piliers de PromptMaster</h2>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="group p-4 bg-accent/50 rounded-xl border border-border hover:border-primary/50 hover:bg-accent transition-all cursor-pointer">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                              <Sparkles className="w-5 h-5 text-blue-400" />
                            </div>
                            <div>
                              <h3 className="font-medium text-sm">Prompt Image</h3>
                              <p className="text-xs text-muted-foreground">Midjourney/DALL-E</p>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground group-hover:text-foreground/90 transition-colors">Optimisation visuelle pour des images photoréalistes et cinématiques.</p>
                        </div>

                        <div className="group p-4 bg-accent/50 rounded-xl border border-border hover:border-primary/50 hover:bg-accent transition-all cursor-pointer">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                              <Code className="w-5 h-5 text-purple-400" />
                            </div>
                            <div>
                              <h3 className="font-medium text-sm">Prompt Code</h3>
                              <p className="text-xs text-muted-foreground">Bolt/Lovable</p>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground group-hover:text-foreground/90 transition-colors">Génération de code propre et fonctionnel pour React, Vue, etc.</p>
                        </div>

                        <div className="group p-4 bg-accent/50 rounded-xl border border-border hover:border-primary/50 hover:bg-accent transition-all cursor-pointer">
                           <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                              <FileText className="w-5 h-5 text-green-400" />
                            </div>
                            <div>
                              <h3 className="font-medium text-sm">Prompt Texte</h3>
                              <p className="text-xs text-muted-foreground">SEO/Blog</p>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground group-hover:text-foreground/90 transition-colors">Création de contenu textuel optimisé pour le référencement et l'engagement.</p>
                        </div>
                      </div>
                    </div>

                    <div className="">
                      <h3 className="text-lg font-semibold mb-4">Activité Récente</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-4 p-4 bg-accent/50 rounded-lg border border-border">
                          <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">Prompt 'Cyber-samouraï'</p>
                            <p className="text-xs text-muted-foreground">5 variations générées • Il y a 2 heures</p>
                          </div>
                          <button className="text-muted-foreground hover:text-foreground">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center gap-4 p-4 bg-accent/50 rounded-lg border border-border">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">Prompt 'Composant React CTA'</p>
                            <p className="text-xs text-muted-foreground">Code généré • Il y a 4 heures</p>
                          </div>
                          <button className="text-muted-foreground hover:text-foreground">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Section 2: The Matrix Flow */}
        <section className="py-24 px-4 bg-background">
          <div className="container mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">De l'Idée au Résultat Expert : Le Flux.</h2>
              <p className="mt-4 text-muted-foreground">Notre processus structure, enrichit et affine chaque instruction pour garantir une performance maximale.</p>
            </div>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
                {/* Step 1 */}
                <div className="bg-card border border-primary/20 rounded-lg p-6 w-full md:w-80 text-center flex flex-col items-center animate-in fade-in-0 slide-in-from-bottom-5 duration-500">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 border border-primary/20 mb-4">
                     <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">1. Votre Idée Brute</h3>
                  <p className="text-sm text-muted-foreground mt-2 font-mono bg-background/30 p-2 rounded-md">"un cyber-samouraï dans une ville pluvieuse"</p>
                </div>
                
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center text-primary md:rotate-0 rotate-90">
                    <Bot className="h-8 w-8 animate-pulse"/>
                </div>

                {/* Step 2 */}
                <div className="relative bg-card border-2 border-primary rounded-lg p-6 w-full md:w-96 text-center flex flex-col items-center shadow-[0_0_40px_-10px_oklch(var(--primary)/0.5)] animate-in fade-in-0 slide-in-from-bottom-5 duration-500" style={{ "--index": 1 } as React.CSSProperties}>
                  <div className="absolute -top-3 px-3 py-1 text-xs font-bold text-primary-foreground bg-primary rounded-full">PROMPTMASTER AI</div>
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 border border-primary/20 mb-4">
                     <Bot className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">2. Optimisation & Grounding</h3>
                  <p className="text-sm text-muted-foreground mt-2 font-mono bg-background/30 p-2 rounded-md">Applique le framework C.O.S.T.A.R, ancre les faits (Neo-Kyoto, 2077), et enrichit le style...</p>
                </div>

                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center text-primary md:rotate-0 rotate-90">
                    <Bot className="h-8 w-8 animate-pulse"/>
                </div>

                {/* Step 3 */}
                <div className="bg-card border border-primary/20 rounded-lg p-6 w-full md:w-80 text-center flex flex-col items-center animate-in fade-in-0 slide-in-from-bottom-5 duration-500" style={{ "--index": 2 } as React.CSSProperties}>
                   <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 border border-primary/20 mb-4">
                     <Code className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">3. Prompt Expert</h3>
                  <p className="text-sm text-muted-foreground mt-2 font-mono bg-background/30 p-2 rounded-md">Photorealistic, cinematic shot of a cyber-samurai in the rain-slicked streets of Neo-Kyoto, 2077...</p>
                </div>
            </div>
          </div>
        </section>
        
        {/* Animated Terminal Demo Section */}
        <section className="py-24 px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">Voyez la Magie Opérer en Temps Réel</h2>
            <p className="mt-4 text-muted-foreground">Notre terminal de démonstration illustre comment PromptMaster analyse, enrichit et transforme vos idées brutes en instructions d'expert pour différents modèles d'IA.</p>
          </div>
          <AnimatedTerminalDemo />
        </section>


        {/* Final CTA Section */}
        <section className="py-32 px-4">
          <div className="container text-center mx-auto">
              <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">Prêt à lancer la séquence ?</h2>
                <p className="text-muted-foreground text-lg">Arrêtez de deviner. Commencez à construire avec une précision chirurgicale.</p>
                <div className="flex justify-center">
                   <Button asChild size="lg" className="px-8 py-7 text-lg font-semibold rounded-lg bg-primary text-primary-foreground hover:shadow-[0_0_30px_0px_oklch(var(--primary)/0.6)] hover:bg-primary/90 transition-all duration-300 animate-button-pulse">
                    <Link href="/tool">Démarrer une Nouvelle Session</Link>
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
