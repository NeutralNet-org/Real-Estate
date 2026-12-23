'use client';

import React from 'react';
import Link from 'next/link';
import { Building2, Mail, Phone, MapPin } from 'lucide-react';
import { mockTenants } from '@/lib/mockData';
import AIWidget from '@/components/AIWidget';
import { LanguageProvider, LanguageSwitcher, useLanguage } from '@/components/LanguageContext';
import ConsentAnalytics from '@/components/ConsentAnalytics';

function TenantInnerShell({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const tenant = mockTenants[slug] || mockTenants.demo;
  const { dict, locale } = useLanguage();
  const basePath = `/tenant/${slug}`;

  return (
    <div className="flex flex-col min-h-screen">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            :root {
              --primary: ${tenant.themeConfig.primaryHsl};
              --secondary: ${tenant.themeConfig.secondaryHsl};
              --font-sans: ${tenant.themeConfig.fontFamily}, system-ui, -apple-system, sans-serif;
            }
            body {
              font-family: var(--font-sans);
            }
          `,
        }}
      />

      <header className="border-b border-border/40 bg-background/95 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link href={basePath} className="flex items-center gap-2 shrink-0">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-primary to-primary/80 flex items-center justify-center shadow-md">
              <Building2 className="h-5 w-5 text-white" aria-hidden="true" />
            </div>
            <span className="font-bold text-base sm:text-lg tracking-tight text-foreground">
              {tenant.companyName}
            </span>
          </Link>

          <nav aria-label="Tenant navigation" className="hidden lg:flex items-center gap-5 text-sm font-medium text-muted-foreground">
            <Link href={basePath} className="hover:text-primary transition-colors">{dict.nav.home}</Link>
            <Link href={`${basePath}/properties`} className="hover:text-primary transition-colors">{dict.nav.properties}</Link>
            <Link href={`${basePath}/about`} className="hover:text-primary transition-colors">{dict.nav.about}</Link>
            <Link href={`${basePath}/blog`} className="hover:text-primary transition-colors">{dict.nav.blog}</Link>
            <Link href={`${basePath}/faqs`} className="hover:text-primary transition-colors">{dict.nav.faqs}</Link>
            <Link href={`${basePath}/contact`} className="hover:text-primary transition-colors">{dict.nav.contact}</Link>
            <Link href={`${basePath}/admin`} className="hover:text-primary transition-colors font-semibold text-foreground">{dict.nav.admin}</Link>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link
              href={`${basePath}/contact`}
              className="hidden sm:inline-flex text-sm font-medium bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-all shadow-md"
            >
              {dict.nav.bookViewing}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col">{children}</main>

      <AIWidget tenantName={tenant.companyName} />

      <footer className="bg-secondary text-secondary-foreground border-t border-border/20">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" aria-hidden="true" />
              <span className="font-bold text-lg">{tenant.companyName}</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{tenant.tagline}</p>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-foreground">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href={basePath} className="hover:text-primary transition-colors">{dict.nav.home}</Link></li>
              <li><Link href={`${basePath}/properties`} className="hover:text-primary transition-colors">{dict.nav.properties}</Link></li>
              <li><Link href={`${basePath}/about`} className="hover:text-primary transition-colors">{dict.nav.about}</Link></li>
              <li><Link href={`${basePath}/blog`} className="hover:text-primary transition-colors">{dict.nav.blog}</Link></li>
              <li><Link href={`${basePath}/admin`} className="hover:text-primary transition-colors">{dict.nav.admin}</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-foreground">Legal &amp; SEO</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href={`${basePath}/privacy`} className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href={`${basePath}/terms`} className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href={`${basePath}/faqs`} className="hover:text-primary transition-colors">{dict.nav.faqs}</Link></li>
              <li><a href="/sitemap.xml" className="hover:text-primary transition-colors">XML Sitemap</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-foreground">{dict.nav.contact}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <span>{tenant.contactEmail}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <span>{tenant.contactPhone}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>{tenant.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/10 py-6 text-center text-xs text-muted-foreground">
          &copy; 2026 {tenant.companyName} · Powered by Have Your Business Online™
        </div>
      </footer>

      <ConsentAnalytics locale={locale} />
    </div>
  );
}

export default function TenantShell({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider>
      <TenantInnerShell slug={slug}>{children}</TenantInnerShell>
    </LanguageProvider>
  );
}
