import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, BrainCircuit, Search, Rocket } from 'lucide-react';
import Image from 'next/image';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full pt-20 pb-24 md:pt-32 md:pb-40 border-b bg-background relative overflow-hidden">
          <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16 items-center">
              <div className="flex flex-col justify-center space-y-6 animate-in fade-in slide-in-from-top-12 duration-1000">
                <div className="space-y-4">
                  <h1 className="text-4xl font-black tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    Finis les prompts ratés. Bienvenue dans l&apos;ère de la Création AI Parfaite.
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    PromptMaster utilise les frameworks d’experts (CO-STAR, RTF) et la recherche Google en temps réel pour optimiser vos commandes Texte, Image et Code.
                  </p>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button asChild size="lg" className="font-bold text-lg animate-glow transition-all duration-300 hover:scale-105">
                    <Link href="/tool">Démarrer Gratuitement</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="font-bold text-lg transition-all duration-300 hover:scale-105">
                    <Link href="#features">Voir les Fonctionnalités</Link>
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">Rejoint par 1000+ créateurs IA.</p>
              </div>
              <div className="relative flex items-center justify-center animate-in fade-in zoom-in-90 duration-1000">
                 <div className="absolute -inset-2 rounded-full bg-primary/20 blur-3xl animate-glow"></div>
                 <Image
                    src="https://picsum.photos/seed/promptmaster/600/400"
                    alt="PromptMaster App Screenshot"
                    width={600}
                    height={400}
                    className="rounded-xl shadow-2xl shadow-primary/20 border-2 border-primary/20 relative"
                    data-ai-hint="application screenshot"
                  />
              </div>
            </div>
          </div>
        </section>

        {/* Problem -> Solution Section */}
        <section id="problem-solution" className="w-full py-20 md:py-28 bg-background">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Le Problème n&apos;est pas l&apos;IA, mais la Communication.</h2>
              <p className="text-muted-foreground md:text-lg">
                Des instructions faibles ou vagues mènent à des résultats médiocres. PromptMaster agit comme votre traducteur expert, transformant vos idées brutes en commandes claires et structurées que les modèles d&apos;IA comprennent parfaitement, garantissant des résultats de haute qualité à chaque fois.
              </p>
            </div>
          </div>
        </section>


        {/* Key Features Section */}
        <section id="features" className="w-full py-20 md:py-28 border-t">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Fonctionnalités Clés</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">La puissance d&apos;un expert en IA, dans votre navigateur.</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Allez au-delà de la simple suggestion de mots-clés. PromptMaster intègre des méthodologies éprouvées pour des résultats inégalés.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3">
              <Card className="bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-1 animate-in fade-in zoom-in-95 duration-500">
                <CardHeader className="flex flex-col items-center text-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3 border border-primary/20">
                    <BrainCircuit className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold">Frameworks de Gurus</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  Intègre des structures de prompts avancées comme CO-STAR, TAG et RTF pour une précision et une créativité maximales.
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-1 animate-in fade-in zoom-in-95 duration-500 [animation-delay:150ms]">
                <CardHeader className="flex flex-col items-center text-center gap-4">
                   <div className="rounded-full bg-primary/10 p-3 border border-primary/20">
                    <Search className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold">Grounding Google Search</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  Ancre les prompts dans la réalité en intégrant des informations pertinentes issues de la recherche Google en temps réel.
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-1 animate-in fade-in zoom-in-95 duration-500 [animation-delay:300ms]">
                <CardHeader className="flex flex-col items-center text-center gap-4">
                   <div className="rounded-full bg-primary/10 p-3 border border-primary/20">
                    <Rocket className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold">Optimisation Multi-Plateforme</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  Adapte automatiquement vos prompts pour Midjourney, Gemini, GPT-4, le développement de code, et plus encore.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="w-full py-20 md:py-28">
          <div className="container">
            <div className="rounded-2xl border border-primary/20 bg-accent/20 px-6 py-12 md:py-20 md:px-12 backdrop-blur-sm">
              <div className="grid gap-6 lg:grid-cols-2 lg:gap-16 items-center">
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-4xl font-bold">Passez au niveau supérieur de la création AI.</h2>
                  <p className="text-muted-foreground text-lg">Arrêtez de deviner. Commencez à créer avec précision.</p>
                </div>
                <div className="flex justify-start lg:justify-end">
                   <Button asChild size="lg" className="font-bold text-lg w-full sm:w-auto animate-glow transition-all duration-300 hover:scale-105">
                    <Link href="/tool">Accéder à l&apos;Outil</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
