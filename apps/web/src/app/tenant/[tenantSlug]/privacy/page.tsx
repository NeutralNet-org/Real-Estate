import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { mockTenants } from '@/lib/mockData';

export default function PrivacyPage({ params }: { params: { tenantSlug: string } }) {
  const slug = params.tenantSlug;
  const tenant = mockTenants[slug] || mockTenants.demo;

  return (
    <div className="bg-background min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-6 space-y-8">
        <div className="flex items-center gap-3 border-b border-border/40 pb-4">
          <ShieldAlert className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-extrabold tracking-tight">Privacy Policy</h1>
        </div>

        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <p>
            Effective Date: July 3, 2026. This Privacy Policy describes how <strong>{tenant.companyName}</strong> collects, uses, and shares information in connection with your use of our websites, client portals, viewing schedulers, and associated services.
          </p>

          <h3 className="font-bold text-base text-foreground pt-4">1. Information We Collect</h3>
          <p>
            We collect personal details that you provide directly to us when booking property viewings, submitting contact forms, requesting maintenance, or entering lease agreements. This may include your name, email address, telephone number, physical address, financial details for rent ledgering, and photos uploaded for maintenance orders.
          </p>

          <h3 className="font-bold text-base text-foreground pt-4">2. How We Use Your Information</h3>
          <p>
            We process your information to manage property listings, schedule agent calendars, ledger payments, coordinate maintenance contractors, run our client CRM pipeline, and provide AI Property Assistant answers grounded in our agency knowledge base.
          </p>

          <h3 className="font-bold text-base text-foreground pt-4">3. Sharing of Information</h3>
          <p>
            We do not share your private contact or contract data with third parties except as required to coordinate maintenance operations (dispatched to licensed contractors) or execute payment services via our payment providers (such as Stripe).
          </p>

          <h3 className="font-bold text-base text-foreground pt-4">4. Security of Data</h3>
          <p>
            Your information is stored inside secure relational schemas isolated by tenant identity. Access is controlled by role-based guards, and administrative actions are logged in auditing databases.
          </p>
        </div>
      </div>
    </div>
  );
}
