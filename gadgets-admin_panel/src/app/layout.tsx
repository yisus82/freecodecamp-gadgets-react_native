import { Toaster } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';
import '@/styles/globals.css';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Gadgets Admin Panel',
  description: 'Admin panel for managing gadgets react native app',
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => (
  <html
    lang='en'
    className={`${cn('font-sans', geistSans.variable)} ${cn('font-mono', geistMono.variable)}`}
  >
    <body>
      <main>{children}</main>
      <Toaster
        position='top-center'
        richColors
        duration={3000}
        theme='light'
        toastOptions={{
          classNames: {
            toast: 'cn-toast',
          },
        }}
      />
    </body>
  </html>
);

export default RootLayout;
