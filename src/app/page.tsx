
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Bot, Cpu, Search, Sparkles, Terminal } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-[#000000] text-white">
      <Header />

      <main className="flex-1">
        {/* Section 1: Hero */}
        <section className="min-h-screen flex flex-col items-center justify-center bg-black relative overflow-hidden px-4">
          <div className="absolute inset-0 z-0 celestial-grid animate-in fade-in duration-1000 [animation-timeline:view()] [animation-range:0_400px]" />
          
          <div className="text-center relative z-10 animate-in fade-in duration-1000">
            <h1 className="text-4xl lg:text-7xl font-bold text-white tracking-tight mb-8">
              <span className="relative">
                <span className="relative z-10">Precision is the new standard.</span>
                <span aria-hidden="true" className="absolute inset-0 animate-text-glitch text-primary/50 blur-sm z-0">
                  Precision is the new standard.
                </span>
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10">
              PromptMaster n'est pas un outil, c'est un laboratoire. Transformez vos idées brutes en instructions parfaites pour l'IA.
            </p>
            <Button asChild size="lg" className="px-8 py-7 text-lg font-semibold rounded-lg bg-primary text-black hover:shadow-[0_0_30px_0px_hsl(var(--primary)/0.6)] hover:bg-primary/90 transition-all duration-300 animate-button-pulse">
              <Link href="/tool">Entrer dans le Laboratoire</Link>
            </Button>
          </div>
          
          <div className="w-full mt-20 z-10 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
            <div className="max-w-6xl mx-auto">
              <div className="bg-[#0c0c0c]/90 border border-white/10 rounded-xl overflow-hidden glass-effect shadow-2xl relative">
                {/* Terminal Header */}
                <div className="bg-white/5 border-b border-white/5 px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-2 mr-4">
                      <div className="w-3 h-3 bg-[#ff5f56] rounded-full"></div>
                      <div className="w-3 h-3 bg-[#ffbd2e] rounded-full"></div>
                      <div className="w-3 h-3 bg-[#27c93f] rounded-full"></div>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-400 text-xs font-mono">
                      <Terminal className="w-3 h-3" />
                      <span>promptmaster-cli — bash — 80x24</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold bg-white/5 px-2 py-1 rounded">Interactive Mode</span>
                  </div>
                </div>

                {/* Terminal Content Area */}
                <div className="p-6 lg:p-10 font-mono text-sm sm:text-base leading-relaxed overflow-hidden relative">
                  <div className="space-y-2">
                    <div className="text-white flex"><span className="text-cyan-400 mr-2">➜</span> <span>promptmaster optimize --idea "cat in space" --style "cinematic"</span></div>
                    <div className="text-gray-400 italic"><span>Analyizing semantic intent...</span></div>
                    <div className="text-gray-400 italic"><span>Detected missing parameters: Lighting, Camera Angle, Resolution</span></div>
                    <div className="text-blue-400">[PROCESS] <span>Accessing Midjourney v6 Knowledge Base...</span></div>
                    <div className="text-blue-400">[PROCESS] <span>Injecting style modifiers: [Volumetric Lighting, 8k, Octane Render]...</span></div>
                    <div className="text-green-400 font-bold mt-2"><span>&gt;&gt; OPTIMIZATION COMPLETE (0.42s)</span></div>
                    <div className="text-gray-300 mt-2 p-3 bg-white/5 border border-white/10 rounded font-mono text-xs sm:text-sm"><span>/imagine prompt: A hyper-realistic close-up portrait of a Maine Coon cat floating in zero gravity inside a futuristic space station airlock. Bioluminescent stars visible through the porthole window. Cinemat</span></div>
                  </div>
                </div>

                {/* Terminal Status Footer */}
                <div className="bg-white/5 border-t border-white/5 px-6 py-2 flex items-center justify-between text-xs font-mono text-gray-500">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-cyan-500/50 mr-2 animate-pulse"></span>Connected to Neural Engine</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span>v2.4.0</span>
                    <span>LATENCY: 42ms</span>
                    <span className="text-cyan-400">CO-STAR FRAMEWORK</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: The Matrix Flow */}
        <section className="py-24 px-4 bg-black">
          <div className="container mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">De l'Idée au Résultat Expert : Le Flux.</h2>
              <p className="mt-4 text-gray-400">Notre processus structure, enrichit et affine chaque instruction pour garantir une performance maximale.</p>
            </div>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
                {/* Step 1 */}
                <div className="bg-[#0A0A0A] border border-primary/20 rounded-lg p-6 w-full md:w-80 text-center flex flex-col items-center animate-in fade-in-0 slide-in-from-bottom-5 duration-500">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 border border-primary/20 mb-4">
                     <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-white">1. Votre Idée Brute</h3>
                  <p className="text-sm text-gray-400 mt-2 font-mono bg-black/30 p-2 rounded-md">"un cyber-samouraï dans une ville pluvieuse"</p>
                </div>
                
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center text-primary md:rotate-0 rotate-90">
                    <Bot className="h-8 w-8 animate-pulse"/>
                </div>

                {/* Step 2 */}
                <div className="relative bg-[#0A0A0A] border-2 border-primary rounded-lg p-6 w-full md:w-96 text-center flex flex-col items-center shadow-[0_0_40px_-10px_hsl(var(--primary)/0.5)] animate-in fade-in-0 slide-in-from-bottom-5 duration-500" style={{"--index": 1} as React.CSSProperties}>
                  <div className="absolute -top-3 px-3 py-1 text-xs font-bold text-black bg-primary rounded-full">PROMPTMASTER AI</div>
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 border border-primary/20 mb-4">
                     <Bot className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-white">2. Optimisation & Grounding</h3>
                  <p className="text-sm text-gray-400 mt-2 font-mono bg-black/30 p-2 rounded-md">Applique le framework C.O.S.T.A.R, ancre les faits (Neo-Kyoto, 2077), et enrichit le style...</p>
                </div>

                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center text-primary md:rotate-0 rotate-90">
                    <Bot className="h-8 w-8 animate-pulse"/>
                </div>

                {/* Step 3 */}
                <div className="bg-[#0A0A0A] border border-primary/20 rounded-lg p-6 w-full md:w-80 text-center flex flex-col items-center animate-in fade-in-0 slide-in-from-bottom-5 duration-500" style={{"--index": 2} as React.CSSProperties}>
                   <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 border border-primary/20 mb-4">
                     <Cpu className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-white">3. Prompt Expert</h3>
                  <p className="text-sm text-gray-400 mt-2 font-mono bg-black/30 p-2 rounded-md">Photorealistic, cinematic shot of a cyber-samurai in the rain-slicked streets of Neo-Kyoto, 2077...</p>
                </div>
            </div>
          </div>
        </section>

        {/* Section 3: Engineering Report */}
        <section className="py-24 px-4 bg-black">
          <div className="container mx-auto">
            <div className="max-w-xl mb-12">
              <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl">Rapport d'Ingénierie.</h2>
              <p className="mt-4 text-gray-400">Les trois piliers technologiques qui garantissent des résultats supérieurs.</p>
            </div>
            <div className="grid gap-px md:grid-cols-3 border border-primary/20">
              <div className="bg-[#050505] p-8 space-y-4 hover:bg-primary/10 transition-colors">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-bold text-white">Frameworks d'Experts</h3>
                </div>
                <p className="text-gray-400">Intègre des frameworks de prompting avancés (CO-STAR, RTF) pour structurer vos idées comme un expert.</p>
              </div>
              <div className="bg-[#050505] p-8 space-y-4 hover:bg-primary/10 transition-colors">
                <div className="flex items-center gap-3">
                  <Search className="h-6 w-6 text-primary" />
                   <h3 className="text-xl font-bold text-white">Grounding & Réalité</h3>
                </div>
                <p className="text-gray-400">Ancre les prompts dans la réalité en intégrant des données pertinentes issues de la recherche Google.</p>
              </div>
              <div className="bg-[#050505] p-8 space-y-4 hover:bg-primary/10 transition-colors">
                 <div className="flex items-center gap-3">
                  <Cpu className="h-6 w-6 text-primary" />
                   <h3 className="text-xl font-bold text-white">Optimisation Ciblée</h3>
                </div>
                <p className="text-gray-400">Adapte la syntaxe et le style du prompt final pour le modèle d'IA spécifique que vous ciblez (Midjourney, Gemini, etc.).</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-32 px-4">
          <div className="container text-center mx-auto">
              <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Prêt à lancer la séquence ?</h2>
                <p className="text-gray-400 text-lg">Arrêtez de deviner. Commencez à construire avec une précision chirurgicale.</p>
                <div className="flex justify-center">
                   <Button asChild size="lg" className="px-8 py-7 text-lg font-semibold rounded-lg bg-primary text-black hover:shadow-[0_0_30px_0px_hsl(var(--primary)/0.6)] hover:bg-primary/90 transition-all duration-300 animate-button-pulse">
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

    