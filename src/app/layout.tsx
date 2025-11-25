import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import { Outfit } from 'next/font/google';
import { Header } from '@/components/header';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-sans' });


export const metadata: Metadata = {
  title: 'PromptMaster AI',
  description: "Transformez vos idées en Prompts d'Experts pour Midjourney, GPT-4, Gemini et plus.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${outfit.variable} font-sans antialiased`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main>{children}</main>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
