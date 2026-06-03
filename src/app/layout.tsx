import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Mission 1 — Cinema. Redefined. | GoPro',
  description: 'The world\'s most advanced compact cinema camera. 8K Open Gate. 1" Sensor. GP3 Processor. HyperSmooth stabilization. Waterproof to 20m.',
  keywords: ['GoPro Mission 1', '8K camera', 'cinema camera', 'action camera', 'compact camera'],
  openGraph: {
    title: 'Mission 1 — Cinema. Redefined.',
    description: 'The new compact cinematic camera system. Built for creators who demand more.',
    images: [{ url: '/images/cam2.png', width: 1200, height: 630, alt: 'GoPro Mission 1 PRO' }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Mission 1 — Cinema. Redefined.' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#000000',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}
