import Link from "next/link";
import { Bot } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Bot className="h-6 w-6 text-primary" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {new Date().getFullYear()} PromptMaster AI. Tous droits réservés.
          </p>
        </div>
        <nav className="flex gap-4 sm:ml-auto sm:gap-6">
          <Link
            href="#"
            className="text-sm hover:underline underline-offset-4 text-muted-foreground"
            prefetch={false}
          >
            Termes et Conditions
          </Link>
          <Link
            href="#"
            className="text-sm hover:underline underline-offset-4 text-muted-foreground"
            prefetch={false}
          >
            Confidentialité
          </Link>
        </nav>
      </div>
    </footer>
  )
}
