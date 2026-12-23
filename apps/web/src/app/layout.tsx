import './globals.css';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/api';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'Have Your Business Online™ — Multi-Country Real Estate Platform',
    template: '%s | Have Your Business Online™',
  },
  description:
    'Multi-tenant Next.js, NestJS & PostgreSQL real estate platform with 4-language RTL support, validated enquiries, WCAG 2.2 AA accessibility, and technical SEO.',
  alternates: {
    canonical: '/',
    languages: {
      en: '/?lang=en',
      fr: '/?lang=fr',
      pt: '/?lang=pt',
      ar: '/?lang=ar',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>
        <div id="main-content" className="min-h-screen flex flex-col bg-background text-foreground">
          {children}
        </div>
      </body>
    </html>
  );
}
