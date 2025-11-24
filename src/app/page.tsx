import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bot, Cpu, Search, Sparkles } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-black text-gray-200">
      {/* Celestial Grid Background */}
      <div
        className="absolute inset-0 -z-10 h-full w-full"
        style={{
          backgroundImage:
            'radial-gradient(circle, hsla(217, 91%, 60%, 0.1) 1px, transparent 1px)',
          backgroundSize: '2rem 2rem',
          animation: 'grid-pulse 20s linear infinite',
          maskImage: 'radial-gradient(ellipse 80% 50% at 50% 0%, black, transparent 70%)'
        }}
      ></div>

      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full h-[80vh] flex flex-col items-center justify-center text-center px-6 relative">
           <div className="absolute inset-0 -z-20 bg-black"></div>
           <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent -z-10"></div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white relative">
            <span className="electric-gradient-text bg-clip-text text-transparent">
              Precision is the Future.
            </span>
            <span 
              aria-hidden="true" 
              className="absolute top-0 left-0 electric-gradient-text bg-clip-text text-transparent opacity-30 blur-sm animate-text-glitch"
            >
              Precision is the Future.
            </span>
          </h1>
          <p className="max-w-2xl mx-auto mt-6 text-lg md:text-xl text-gray-400">
            PromptMaster AI n'est pas un simple outil. C'est un laboratoire de précision pour transformer vos idées brutes en instructions parfaites pour l'IA.
          </p>
          <div className="mt-10">
            <Button asChild size="lg" className="bg-primary text-primary-foreground font-bold text-lg px-8 py-6 rounded-full shadow-[0_0_30px_0px_hsl(var(--primary)/0.4)] hover:bg-primary/90 hover:shadow-[0_0_40px_0px_hsl(var(--primary)/0.6)] transition-all duration-300">
              <Link href="/tool">Entrer dans le Laboratoire</Link>
            </Button>
          </div>
        </section>

        {/* The Matrix Section */}
        <section className="w-full py-20 md:py-32">
          <div className="container px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">De l'Idée au Résultat Expert : Le Flux.</h2>
              <p className="mt-4 text-gray-400">Notre processus structure, enrichit et affine chaque instruction pour garantir une performance maximale.</p>
            </div>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
                {/* Step 1 */}
                <div className="glass-card p-6 rounded-xl w-full md:w-80 text-center flex flex-col items-center border-blue-500/20">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-500/10 border border-blue-500/20 mb-4">
                     <Sparkles className="h-6 w-6 text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-white">1. Votre Idée Brute</h3>
                  <p className="text-sm text-gray-400 mt-2 font-mono bg-black/30 p-2 rounded-md">"un cyber-samouraï dans une ville pluvieuse"</p>
                </div>
                
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center text-blue-500 md:rotate-0 rotate-90">
                    <ArrowRight className="h-8 w-8 animate-pulse"/>
                </div>

                {/* Step 2 */}
                <div className="relative glass-card p-6 rounded-xl w-full md:w-96 text-center flex flex-col items-center border-2 border-blue-500 shadow-[0_0_40px_-10px_hsl(var(--primary)/0.5)]">
                  <div className="absolute -top-3 px-3 py-1 text-xs font-bold text-black bg-blue-400 rounded-full">PROMPTMASTER AI</div>
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-500/10 border border-blue-500/20 mb-4">
                     <Bot className="h-6 w-6 text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-white">2. Optimisation & Grounding</h3>
                  <p className="text-sm text-gray-400 mt-2 font-mono bg-black/30 p-2 rounded-md">Applique le framework C.O.S.T.A.R, ancre les faits (Neo-Kyoto, 2077), et enrichit le style...</p>
                </div>

                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center text-blue-500 md:rotate-0 rotate-90">
                    <ArrowRight className="h-8 w-8 animate-pulse"/>
                </div>

                {/* Step 3 */}
                <div className="glass-card p-6 rounded-xl w-full md:w-80 text-center flex flex-col items-center border-blue-500/20">
                   <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-500/10 border border-blue-500/20 mb-4">
                     <Cpu className="h-6 w-6 text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-white">3. Prompt Expert</h3>
                  <p className="text-sm text-gray-400 mt-2 font-mono bg-black/30 p-2 rounded-md">Photorealistic, cinematic shot of a cyber-samurai in the rain-slicked streets of Neo-Kyoto, 2077...</p>
                </div>
            </div>
          </div>
        </section>

        {/* Tech Sheet Section */}
        <section className="w-full py-20 md:py-32">
          <div className="container px-6">
            <div className="max-w-xl mb-12">
              <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl">Rapport d'Ingénierie.</h2>
              <p className="mt-4 text-gray-400">Les trois piliers technologiques qui garantissent des résultats supérieurs.</p>
            </div>
            <div className="grid gap-px md:grid-cols-3 bg-blue-500/20">
              <div className="bg-black p-8 space-y-4 hover:bg-blue-900/20 transition-colors">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-6 w-6 text-blue-400" />
                  <h3 className="text-xl font-bold text-white">Frameworks d'Experts</h3>
                </div>
                <p className="text-gray-400">Intègre des frameworks de prompting avancés (CO-STAR, RTF) pour structurer vos idées comme un expert.</p>
              </div>
              <div className="bg-black p-8 space-y-4 hover:bg-blue-900/20 transition-colors">
                <div className="flex items-center gap-3">
                  <Search className="h-6 w-6 text-blue-400" />
                   <h3 className="text-xl font-bold text-white">Grounding & Réalité</h3>
                </div>
                <p className="text-gray-400">Ancre les prompts dans la réalité en intégrant des données pertinentes issues de la recherche Google.</p>
              </div>
              <div className="bg-black p-8 space-y-4 hover:bg-blue-900/20 transition-colors">
                 <div className="flex items-center gap-3">
                  <Cpu className="h-6 w-6 text-blue-400" />
                   <h3 className="text-xl font-bold text-white">Optimisation Ciblée</h3>
                </div>
                <p className="text-gray-400">Adapte la syntaxe et le style du prompt final pour le modèle d'IA spécifique que vous ciblez (Midjourney, Gemini, etc.).</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="w-full py-20 md:py-32">
          <div className="container text-center">
              <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Prêt à lancer la séquence ?</h2>
                <p className="text-gray-400 text-lg">Arrêtez de deviner. Commencez à construire avec une précision chirurgicale.</p>
                <div className="flex justify-center">
                   <Button asChild size="lg" className="bg-primary text-primary-foreground font-bold text-lg px-8 py-6 rounded-full shadow-[0_0_30px_0px_hsl(var(--primary)/0.4)] hover:bg-primary/90 hover:shadow-[0_0_40px_0px_hsl(var(--primary)/0.6)] transition-all duration-300">
                    <Link href="/tool">Démarrer une Nouvelle session</Link>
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
