import { Bot } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between glass-card px-6 py-3 rounded-full">
          <Link href="/" className="flex items-center justify-center gap-2" prefetch={false}>
            <Bot className="h-6 w-6 text-blue-400" />
            <span className="text-xl font-bold text-white">PromptMaster</span>
          </Link>
          <div className="hidden lg:flex items-center gap-6">
            <Link
              href="#features"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              prefetch={false}
            >
              Fonctionnalités
            </Link>
            <Link
              href="#"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              prefetch={false}
            >
              Témoignages
            </Link>
             <Link
              href="#"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              prefetch={false}
            >
              Tarifs
            </Link>
          </div>
          <Button asChild className="bg-primary text-primary-foreground font-semibold hidden lg:flex px-6 rounded-full hover:bg-primary/90">
            <Link href="/tool">
              Accéder à l'Outil
            </Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}
