import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MecanoCAR – Taller Mecánico Integral en Buenos Aires',
  description:
    'Mecánica general, chapa y pintura profesional en Buenos Aires, Argentina. Diagnóstico computarizado, presupuesto sin cargo y más de 20 años de experiencia. Pedí tu turno online.',
  keywords: [
    'taller mecánico Buenos Aires',
    'chapa y pintura Buenos Aires',
    'mecánica integral Argentina',
    'diagnóstico computarizado',
    'turno mecánico online',
    'MecanoCAR',
  ],
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: 'MecanoCAR',
    title: 'MecanoCAR – Taller Mecánico Integral en Buenos Aires',
    description:
      'Mecánica general, chapa y pintura profesional en Buenos Aires, Argentina. +20 años de experiencia.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'MecanoCAR – Taller Mecánico',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MecanoCAR – Taller Mecánico Integral en Buenos Aires',
    description:
      'Mecánica general, chapa y pintura profesional en Buenos Aires, Argentina.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
