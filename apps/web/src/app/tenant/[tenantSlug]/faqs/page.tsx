'use client';

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { mockTenants, mockFAQs } from '@/lib/mockData';

export default function FAQsPage({ params }: { params: { tenantSlug: string } }) {
  const slug = params.tenantSlug;
  const tenant = mockTenants[slug] || mockTenants.demo;
  const faqs = mockFAQs[slug] || mockFAQs.demo;

  // Track expanded accordion indices
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <div className="bg-background min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-6 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
            <HelpCircle className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Frequently Asked Questions</h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Find answers to standard procedures, documentation requirements, and lease operations at {tenant.companyName}.
          </p>
        </div>

        {/* FAQs Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div 
                key={faq.id} 
                className="rounded-2xl border border-border/40 bg-card overflow-hidden transition-all shadow-sm hover:shadow-md"
              >
                <button
                  onClick={() => toggleExpand(faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-foreground hover:text-primary transition-colors focus:outline-none"
                >
                  <span className="pr-4">{faq.question}</span>
                  {isExpanded ? (
                    <ChevronUp className="h-5 w-5 text-primary shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-6 pb-6 pt-1 text-sm text-muted-foreground leading-relaxed border-t border-border/10 bg-muted/10 animate-in fade-in duration-300">
                    <div className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wide mb-3">
                      {faq.category}
                    </div>
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
