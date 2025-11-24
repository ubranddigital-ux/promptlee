// app/page.tsx ou votre composant
import { ModelSelect } from '@/components/model-select'
import { PromptForm } from '@/components/prompt-form';
import { Header } from '@/components/header';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
          <section className="text-center space-y-4 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              Transformez vos idées en Prompts d&apos;Experts
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Optimisez vos instructions pour Midjourney, GPT-4, Gemini et d&apos;autres modèles
              d&apos;IA. Obtenez des résultats précis et créatifs.
            </p>
          </section>

          <section className="mt-12 md:mt-16 max-w-3xl mx-auto">
            <PromptForm />
          </section>
        </div>
      </main>
    </div>
  );
}