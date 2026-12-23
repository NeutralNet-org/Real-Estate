import React from 'react';
import Link from 'next/link';
import { Search, Building2, Key, Shield, Compass, Globe2, ArrowRight, CheckCircle2 } from 'lucide-react';
import ConsentAnalytics from '@/components/ConsentAnalytics';

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col">
      <header className="border-b border-border/40 bg-background/95 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-md">
              <Building2 className="h-5 w-5 text-white" aria-hidden="true" />
            </div>
            <span className="font-bold text-lg tracking-tight">
              Have Your Business Online™ <span className="text-blue-600 font-medium">Real Estate</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/tenant/demo/properties" className="hover:text-foreground transition-colors">Properties</Link>
            <Link href="/tenant/demo/blog" className="hover:text-foreground transition-colors">Insights</Link>
            <Link href="/tenant/demo/faqs" className="hover:text-foreground transition-colors">FAQs</Link>
            <Link href="/tenant/demo/contact" className="hover:text-foreground transition-colors">Enquiries</Link>
            <Link href="/tenant/demo/admin" className="hover:text-foreground transition-colors">CMS &amp; Register</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/tenant/demo"
              className="text-sm font-semibold bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all shadow-md"
            >
              Launch Demo Site
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section with Real Architectural Photography */}
      <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28 bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.18),transparent_55%)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/5 text-xs font-semibold text-blue-300">
              <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Multi-Country Platform · EN / FR / PT / العربية (RTL)</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-white">
              Multi-Country Real Estate &amp;{' '}
              <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Content Operations.
              </span>
            </h1>

            <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
              A production-ready Next.js, NestJS &amp; PostgreSQL platform powering multi-brand storefronts, validated enquiry registers, WCAG 2.2 AA accessibility, and technical SEO migrations.
            </p>

            <form action="/tenant/demo/properties" method="get" className="p-2 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md shadow-2xl flex flex-col sm:flex-row gap-2 max-w-2xl">
              <div className="flex-1 grid grid-cols-2 gap-2 text-sm text-white p-2">
                <label className="flex flex-col justify-center px-3 border-r border-white/15">
                  <span className="text-[11px] text-slate-300 uppercase font-bold tracking-wider">Location</span>
                  <input
                    name="search"
                    type="text"
                    placeholder="e.g. Nairobi, Abidjan"
                    className="bg-transparent border-none outline-none text-white placeholder-slate-400 pt-0.5"
                  />
                </label>
                <label className="flex flex-col justify-center px-3">
                  <span className="text-[11px] text-slate-300 uppercase font-bold tracking-wider">Property Type</span>
                  <select name="type" className="bg-transparent border-none outline-none text-white pt-0.5 cursor-pointer">
                    <option value="ALL" className="bg-slate-900">All Types</option>
                    <option value="RESIDENTIAL" className="bg-slate-900">Residential</option>
                    <option value="APARTMENT" className="bg-slate-900">Apartment</option>
                    <option value="VILLA" className="bg-slate-900">Villa</option>
                    <option value="OFFICE" className="bg-slate-900">Commercial Office</option>
                  </select>
                </label>
              </div>

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Search Listings</span>
              </button>
            </form>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/tenant/demo" className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white border border-white/15 transition">
                <span>Apex Realty Kenya</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link href="/tenant/luxe" className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white border border-white/15 transition">
                <span>Luxe Estates (Francophone)</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link href="/tenant/verde" className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white border border-white/15 transition">
                <span>Verde Living (MENA / Cape Town)</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
                alt="Contemporary residential villa showcasing white-label multi-country property listings"
                className="w-full h-[380px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-slate-950/80 border border-white/10 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Live PostgreSQL + NestJS API · WCAG 2.2 AA · SEO Ready</span>
                </div>
                <p className="font-bold text-white mt-1">Karen Botanical Courtyard Villa</p>
                <p className="text-xs text-slate-300">Nairobi, Kenya · Multi-Tenant Portal Demo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <h2 className="text-3xl font-bold tracking-tight">Built for Multi-Market Operations</h2>
            <p className="text-muted-foreground">
              Shared templates, localized content, validated forms, and strict tenant isolation backed by PostgreSQL.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl border border-border/50 bg-card hover:shadow-xl transition-all">
              <div className="h-12 w-12 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center mb-5">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold mb-2">4 Languages &amp; Arabic RTL</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Switch between English, French, Portuguese, and Arabic (<code>dir=&quot;rtl&quot;</code>) with automatic <code>hreflang</code> alternates and sitemap entries.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border/50 bg-card hover:shadow-xl transition-all">
              <div className="h-12 w-12 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center mb-5">
                <Key className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold mb-2">Validated Enquiry Register</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Duplicate submission checks, attachment MIME/size validation, RBAC admin status tracking, audit logging, and CSV export.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border/50 bg-card hover:shadow-xl transition-all">
              <div className="h-12 w-12 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center mb-5">
                <Shield className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold mb-2">Technical SEO &amp; QA Suite</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Includes dynamic <code>sitemap.xml</code>, <code>llms.txt</code>, 301 redirect rules, Consent Mode v2 events, and Playwright + axe WCAG 2.2 AA tests.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-auto border-t border-border/40 bg-muted/30 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <span>&copy; 2026 Have Your Business Online™. All rights reserved.</span>
          <div className="flex flex-wrap gap-5">
            <Link href="/tenant/demo/privacy" className="hover:underline">Privacy Policy</Link>
            <Link href="/tenant/demo/terms" className="hover:underline">Terms of Service</Link>
            <a href="/sitemap.xml" className="hover:underline">Sitemap</a>
            <a href="/llms.txt" className="hover:underline">llms.txt</a>
          </div>
        </div>
      </footer>
      <ConsentAnalytics />
    </div>
  );
}
