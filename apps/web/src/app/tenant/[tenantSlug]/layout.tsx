import React from 'react';
import type { Metadata } from 'next';
import { mockTenants } from '@/lib/mockData';
import { getSiteUrl } from '@/lib/api';
import TenantShell from '@/components/TenantShell';

export async function generateMetadata({
  params,
}: {
  params: { tenantSlug: string };
}): Promise<Metadata> {
  const slug = params.tenantSlug;
  const tenant = mockTenants[slug] || mockTenants.demo;
  const baseUrl = getSiteUrl();
  const canonical = `${baseUrl}/tenant/${slug}`;

  return {
    title: tenant.companyName,
    description: tenant.tagline,
    alternates: {
      canonical,
      languages: {
        en: `${canonical}?lang=en`,
        fr: `${canonical}?lang=fr`,
        pt: `${canonical}?lang=pt`,
        ar: `${canonical}?lang=ar`,
        'x-default': canonical,
      },
    },
    openGraph: {
      title: tenant.companyName,
      description: tenant.tagline,
      url: canonical,
      type: 'website',
    },
  };
}

export default function TenantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { tenantSlug: string };
}) {
  const slug = params.tenantSlug;
  const tenant = mockTenants[slug] || mockTenants.demo;
  const baseUrl = getSiteUrl();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: tenant.companyName,
    description: tenant.tagline,
    url: `${baseUrl}/tenant/${slug}`,
    email: tenant.contactEmail,
    telephone: tenant.contactPhone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: tenant.address,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TenantShell slug={slug}>{children}</TenantShell>
    </>
  );
}
