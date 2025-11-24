import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { AiPromptIcon } from "@hugeicons/core-free-icons";

export function Footer() {
  return (
    <footer className="w-full border-t border-primary/10 bg-transparent mt-20">
      <div className="container flex items-center justify-between gap-4 py-8 text-gray-400">
        <div className="flex items-center gap-2">
          <HugeiconsIcon icon={AiPromptIcon} className="h-5 w-5 text-primary" />
          <p className="text-sm">
            © {new Date().getFullYear()} PromptMaster AI. All rights reserved.
          </p>
        </div>
        <nav className="flex gap-4 sm:gap-6">
          <Link
            href="#"
            className="text-sm hover:text-white transition-colors"
            prefetch={false}
          >
            Terms
          </Link>
          <Link
            href="#"
            className="text-sm hover:text-white transition-colors"
            prefetch={false}
          >
            Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
