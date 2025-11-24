import Link from "next/link";
import { Bot } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-blue-500/10 bg-transparent mt-20">
      <div className="container flex items-center justify-between gap-4 py-8 text-gray-400">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-blue-400" />
          <p className="text-sm">
            © {new Date().getFullYear()} PromptMaster AI. Tous droits réservés.
          </p>
        </div>
        <nav className="flex gap-4 sm:gap-6">
          <Link
            href="#"
            className="text-sm hover:text-white underline-offset-4"
            prefetch={false}
          >
            Termes
          </Link>
          <Link
            href="#"
            className="text-sm hover:text-white underline-offset-4"
            prefetch={false}
          >
            Confidentialité
          </Link>
        </nav>
      </div>
    </footer>
  );
}
