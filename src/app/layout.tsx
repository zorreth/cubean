import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { JetBrains_Mono, Open_Sans } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import HolyLoader from 'holy-loader';

import { Toaster } from '@/components/ui/toast';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { TooltipProvider } from '@/components/ui/tooltip';
import { SidebarTrigger } from '@/components/layout/sidebar-trigger';
import { ThemeProvider } from '@/providers/theme-provider';
import { cn } from '@/lib/cn';

import './globals.css';

const openSans = Open_Sans({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: {
    template: '%s – Cubean',
    default: 'Cubean',
  },
  description:
    'Cubean is a speedcubing timer, progress tracker, and social network for speedcubers. Sync solves, get a public profile, and see your speedcubing analytics on Cubean.',
  metadataBase: new URL('https://cubean.net'),
  openGraph: {
    siteName: 'Cubean',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={cn(
        'h-full antialiased font-sans dark',
        openSans.variable,
        jetbrainsMono.variable,
      )}
      suppressHydrationWarning
    >
      <body className="min-h-dvh flex flex-col">
        <GoogleAnalytics gaId="G-HSCNVLTCT3" />

        <NextIntlClientProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <TooltipProvider>
              <HolyLoader color="#4db26f" showSpinner={false} />

              <SidebarProvider>
                <AppSidebar />

                <SidebarInset>{children}</SidebarInset>

                <SidebarTrigger />
              </SidebarProvider>
            </TooltipProvider>
          </ThemeProvider>
        </NextIntlClientProvider>

        <Toaster />
      </body>
    </html>
  );
}
