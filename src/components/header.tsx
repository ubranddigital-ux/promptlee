import { Bot, Github } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center border-b sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Link href="/" className="flex items-center justify-center gap-2" prefetch={false}>
        <Bot className="h-6 w-6 text-primary" />
        <span className="text-xl font-bold">PromptMaster</span>
      </Link>
      <nav className="ml-10 hidden lg:flex gap-4 sm:gap-6">
        <Link
          href="#features"
          className="text-sm font-medium hover:underline underline-offset-4 text-muted-foreground"
          prefetch={false}
        >
          Fonctionnalités
        </Link>
        <Link
          href="#"
          className="text-sm font-medium hover:underline underline-offset-4 text-muted-foreground"
          prefetch={false}
        >
          Témoignages
        </Link>
        <Link
          href="#"
          className="text-sm font-medium hover:underline underline-offset-4 text-muted-foreground"
          prefetch={false}
        >
          Tarifs
        </Link>
      </nav>
      <div className="ml-auto flex items-center gap-4">
         <Button asChild variant="default" size="sm" className="hidden sm:flex">
          <Link href="/tool">
            Accéder à l'Outil
          </Link>
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
