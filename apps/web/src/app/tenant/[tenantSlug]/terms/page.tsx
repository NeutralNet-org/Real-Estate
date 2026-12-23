import React from 'react';
import { Landmark } from 'lucide-react';
import { mockTenants } from '@/lib/mockData';

export default function TermsPage({ params }: { params: { tenantSlug: string } }) {
  const slug = params.tenantSlug;
  const tenant = mockTenants[slug] || mockTenants.demo;

  return (
    <div className="bg-background min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-6 space-y-8">
        <div className="flex items-center gap-3 border-b border-border/40 pb-4">
          <Landmark className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-extrabold tracking-tight">Terms of Service</h1>
        </div>

        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <p>
            Welcome to the digital portal of <strong>{tenant.companyName}</strong>. By accessing our public website, properties catalog, or client portals, you agree to comply with and be bound by the following Terms of Service.
          </p>

          <h3 className="font-bold text-base text-foreground pt-4">1. Use of the Site</h3>
          <p>
            You agree to use our site for lawful purposes relating to inspecting property listings, booking viewings with our licensed agents, or managing active leases. You must not attempt to scrape listing data or access resources outside your tenant identity boundary.
          </p>

          <h3 className="font-bold text-base text-foreground pt-4">2. Accuracy of Listing Data</h3>
          <p>
            Property features, sizes, prices, and availability are updated regularly from our CRM records. However, all listings are subject to prior sale, lease, change, or withdrawal without notice. Vetted documentation must be processed through an agent to finalize offers.
          </p>

          <h3 className="font-bold text-base text-foreground pt-4">3. AI Assistant Informational Disclaimer</h3>
          <p>
            Our Property Assistant answers are generated from local knowledge base documents using semantic search to minimize hallucinations. All guidelines (such as tax credit advice, mortgage rules, or lease terms) are for informational purposes only and do not constitute formal legal or financial advice.
          </p>

          <h3 className="font-bold text-base text-foreground pt-4">4. Client Portal & Maintenance</h3>
          <p>
            Leaseholders are responsible for protecting their portal log-in credentials. Maintenance requests must be submitted with accurate description details, and landlords are notified of estimated costs prior to contractor dispatch.
          </p>
        </div>
      </div>
    </div>
  );
}
