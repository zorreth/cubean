import './globals.css';
import type { Metadata } from 'next';
import { Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { SidebarTrigger } from '@/components/layout/sidebar-trigger';
import { ThemeProvider } from '@/components/theme/theme-provider';
import { cn } from '@/lib/utils';
import NextTopLoader from 'nextjs-toploader';

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Cubean',
  description:
    'Cubean is a speedcubing timer, progress tracker, and social network for speedcubers. Sync solves, get a public profile, and see your speedcubing analytics on Cubean.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={cn(
        'h-full antialiased font-sans dark',
        hankenGrotesk.variable,
        jetbrainsMono.variable,
      )}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <NextTopLoader color="#4DB26F" showSpinner={false} />

          <SidebarProvider>
            <AppSidebar />

            <SidebarInset>{children}</SidebarInset>

            <SidebarTrigger />
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
