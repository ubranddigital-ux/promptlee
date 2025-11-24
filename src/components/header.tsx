import { Bot, Github } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center border-b">
      <Link href="/" className="flex items-center justify-center gap-2" prefetch={false}>
        <Bot className="h-6 w-6 text-primary" />
        <span className="text-xl font-bold">PromptMaster</span>
      </Link>
      <div className="ml-auto flex items-center gap-2">
        <Button asChild variant="outline" size="sm">
          <Link
            href="https://github.com/firebase/genkit-nextjs-shadcn-starter"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="h-4 w-4" />
            <span className="ml-2 hidden sm:inline">GitHub</span>
          </Link>
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
