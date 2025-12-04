import type { Metadata } from 'next';
import { LanguageProvider } from '@/lib/LanguageContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'Opengameng - Free and Open Source Game Engine',
  description: 'Develop your 2D & 3D games, cross-platform projects, or even XR ideas with Opengameng!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
