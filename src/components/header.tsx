import { Bot } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center justify-center gap-2" prefetch={false}>
            <Bot className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-white">PromptMaster</span>
          </Link>
          {/* Minimalist header, navigation can be in the footer or a dedicated menu */}
        </div>
      </nav>
    </header>
  );
}
