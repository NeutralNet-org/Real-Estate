import React from 'react';
import { Mail, Phone, ShieldCheck, HeartHandshake, Award } from 'lucide-react';
import { mockTenants, mockAgents } from '@/lib/mockData';

export default function AboutPage({ params }: { params: { tenantSlug: string } }) {
  const slug = params.tenantSlug;
  const tenant = mockTenants[slug] || mockTenants.demo;
  const agents = mockAgents[slug] || mockAgents.demo;

  return (
    <div className="bg-background min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6 space-y-20">
        
        {/* Hero Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold tracking-tight">About {tenant.companyName}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We are a certified real estate and property operations group built on transparency, technological precision, and deep market insights.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our platform empowers buyers, tenants, and developers by unifying CRM records, digital leases, active mapping filters, and direct AI-grounded answer frameworks. Whether you are looking for an eco-conscious active solar townhouse or a luxury Bel Air estate, our team is equipped to support you.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-border/40 shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=800&fit=crop" 
              alt="Office Consultation" 
              className="w-full h-80 object-cover"
            />
          </div>
        </div>

        {/* Corporate Core Values */}
        <section className="space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl font-bold tracking-tight">Our Core Values</h2>
            <p className="text-sm text-muted-foreground">The operational standards we follow in every single transaction.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl border border-border/40 bg-card space-y-4 text-center">
              <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-lg">Strict Security Boundaries</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your profiles, contracts, and payment records are protected under robust row-level database structures and audit chains.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border/40 bg-card space-y-4 text-center">
              <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-lg">Frictionless Operations</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Pay rent online, book viewing slots automatically, and submit maintenance tickets directly from your client console.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border/40 bg-card space-y-4 text-center">
              <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                <Award className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-lg">AI Knowledge Augmentation</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Connect with our context-aware Property Assistant for instant answers grounded directly in our verified documentation database.
              </p>
            </div>
          </div>
        </section>

        {/* Our Team / Agents */}
        <section className="space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl font-bold tracking-tight">Meet Our Licensed Brokers</h2>
            <p className="text-sm text-muted-foreground">Certified professionals ready to assist in your next acquisition or tenancy.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {agents.map((item) => (
              <div key={item.id} className="p-6 rounded-2xl border border-border/40 bg-card flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow">
                <img 
                  src={item.avatarUrl} 
                  alt={item.name} 
                  className="h-28 w-28 rounded-full object-cover border-2 border-primary/20 shadow-inner"
                />
                <div>
                  <h4 className="font-bold text-lg">{item.name}</h4>
                  <span className="text-xs text-primary font-semibold uppercase">{item.role}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                  {item.bio}
                </p>
                <div className="pt-2 border-t border-border/40 w-full flex justify-around text-sm text-muted-foreground font-medium">
                  <a href={`mailto:${item.email}`} className="flex items-center gap-1.5 hover:text-primary transition-colors">
                    <Mail className="h-4 w-4" />
                    <span>Email</span>
                  </a>
                  <a href={`tel:${item.phone}`} className="flex items-center gap-1.5 hover:text-primary transition-colors">
                    <Phone className="h-4 w-4" />
                    <span>Call</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
