
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import { AiPromptIcon, Menu01Icon, CloseIcon } from '@hugeicons/core-free-icons';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  // { href: "/features", label: "Fonctionnalités" },
  // { href: "/pricing", label: "Tarification" },
  // { href: "/about", label: "À Propos" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const NavContent = ({ isMobile }: { isMobile?: boolean }) => (
    <>
      <nav
        className={cn(
          'flex items-center gap-6 text-sm',
          isMobile && 'flex-col items-start gap-4'
        )}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => isMobile && setIsMobileMenuOpen(false)}
            className={cn(
              'transition-colors hover:text-primary',
              pathname === link.href ? 'text-primary' : 'text-foreground/60',
              isMobile && 'text-lg'
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div
        className={cn(
          'flex items-center gap-4',
          isMobile && 'flex-col items-stretch gap-4 pt-8'
        )}
      >
        <Button asChild variant="ghost" onClick={() => isMobile && setIsMobileMenuOpen(false)}>
          <Link href="#">Se Connecter</Link>
        </Button>
        <Button asChild onClick={() => isMobile && setIsMobileMenuOpen(false)} className="animate-button-pulse">
          <Link href="/tool">Accéder à l'Outil</Link>
        </Button>
      </div>
    </>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/10">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2" prefetch={false}>
          <HugeiconsIcon icon={AiPromptIcon} className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-white">PromptMaster</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <NavContent />
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <HugeiconsIcon icon={Menu01Icon} className="h-6 w-6" />
                <span className="sr-only">Ouvrir le menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full bg-background p-6">
                 <SheetHeader className="sr-only">
                   <SheetTitle>Menu</SheetTitle>
                   <SheetDescription>
                     Menu de navigation principal. Contient les liens vers les autres pages et les actions de connexion.
                   </SheetDescription>
                 </SheetHeader>
                 <div className="flex items-center justify-between mb-8">
                     <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2" prefetch={false}>
                        <HugeiconsIcon icon={AiPromptIcon} className="h-6 w-6 text-primary" />
                        <span className="text-xl font-bold text-white">PromptMaster</span>
                    </Link>
                    <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                        <HugeiconsIcon icon={CloseIcon} className="h-6 w-6" />
                        <span className="sr-only">Fermer le menu</span>
                    </Button>
                 </div>
              <div className="flex flex-col h-full">
                <NavContent isMobile />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
