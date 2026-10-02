import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Cubean',
  description: 'The speedcubing timer, progress tracker & social platform',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={cn('h-full antialiased font-sans dark', geist.variable)}
    >
      <body className="min-h-full flex flex-col">
        <SidebarProvider>
          <AppSidebar />

          <main>{children}</main>
        </SidebarProvider>
      </body>
    </html>
  );
}
