'use client';

import React from 'react';
import Link from 'next/link';
import { Search, MapPin, ArrowRight, Star } from 'lucide-react';
import { mockTenants, mockProperties, mockTestimonials } from '@/lib/mockData';
import { useLanguage } from '@/components/LanguageContext';

export default function TenantHomePage({ params }: { params: { tenantSlug: string } }) {
  const slug = params.tenantSlug;
  const tenant = mockTenants[slug] || mockTenants.demo;
  const properties = mockProperties[slug] || mockProperties.demo;
  const testimonials = mockTestimonials[slug] || mockTestimonials.demo;
  const { dict } = useLanguage();
  const basePath = `/tenant/${slug}`;

  return (
    <div className="flex flex-col">
      {/* Hero Banner with Real Architectural Photography */}
      <section className="relative min-h-[75vh] flex items-center bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(var(--primary),0.15),transparent_40%)]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl opacity-60" />

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10 w-full grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/5 text-xs text-blue-300 font-semibold">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{dict.hero.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-white">
              {dict.hero.titleLead} <br />
              <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                {dict.hero.titleAccent}
              </span>
            </h1>

            <p className="text-lg text-slate-300 max-w-lg leading-relaxed">
              {tenant.tagline}
            </p>

            {/* Quick Search Widget */}
            <form
              action={`${basePath}/properties`}
              method="get"
              className="p-2 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md shadow-2xl flex flex-col md:flex-row gap-2 max-w-xl"
            >
              <div className="flex-1 grid grid-cols-2 gap-2 text-sm text-white p-2">
                <label className="flex flex-col justify-center px-3 border-e border-white/15">
                  <span className="text-[11px] text-slate-300 uppercase font-bold tracking-wider">
                    {dict.hero.cityLabel}
                  </span>
                  <input
                    name="search"
                    type="text"
                    placeholder={dict.hero.cityPlaceholder}
                    className="bg-transparent border-none outline-none text-white placeholder-slate-400 pt-0.5"
                  />
                </label>
                <label className="flex flex-col justify-center px-3">
                  <span className="text-[11px] text-slate-300 uppercase font-bold tracking-wider">
                    {dict.hero.bedroomsLabel}
                  </span>
                  <select name="bedrooms" className="bg-transparent border-none outline-none text-white pt-0.5 cursor-pointer">
                    <option value="ALL" className="bg-slate-900 text-white">Any</option>
                    <option value="1" className="bg-slate-900 text-white">1+</option>
                    <option value="3" className="bg-slate-900 text-white">3+</option>
                  </select>
                </label>
              </div>

              <button
                type="submit"
                className="bg-primary hover:opacity-90 text-white font-semibold px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>{dict.hero.searchBtn}</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-5">
            <div className="relative p-1 rounded-3xl bg-gradient-to-tr from-white/15 to-transparent border border-white/15 overflow-hidden shadow-2xl">
              <img
                src={properties[0]?.imageUrl || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&fit=crop'}
                alt={properties[0]?.title || 'Featured architectural residence'}
                className="rounded-[22px] w-full h-[380px] object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-slate-950/85 border border-white/10 backdrop-blur-md">
                <span className="text-xs text-blue-300 font-bold">{dict.hero.featuredLabel}</span>
                <h2 className="font-bold text-white mt-1 text-base">{properties[0]?.title || 'Modern Sunset Heights Villa'}</h2>
                <p className="text-xs text-slate-300">
                  {properties[0]?.city || 'Nairobi'} &bull; ${properties[0]?.price?.toLocaleString() || '1,250,000'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section id="properties" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">{dict.nav.properties}</h2>
              <p className="text-muted-foreground mt-2">{tenant.tagline}</p>
            </div>
            <Link
              href={`${basePath}/properties`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              <span>View all listings</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {properties.map((item) => (
              <div key={item.id} className="group rounded-2xl border border-border/40 overflow-hidden bg-card hover:shadow-xl transition-all duration-300">
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={`${item.title} in ${item.city}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow">
                    {item.propertyType}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-bold text-lg line-clamp-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                    <span>{item.address}, {item.city}</span>
                  </p>
                  <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                  <div className="pt-3 border-t border-border/40 flex items-center justify-between">
                    <span className="font-extrabold text-lg text-primary">${item.price.toLocaleString()}</span>
                    <Link
                      href={`${basePath}/contact`}
                      className="text-xs font-bold text-primary hover:underline"
                    >
                      {dict.nav.bookViewing} &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted/30 border-t border-border/30">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold tracking-tight mb-8 text-center">Client &amp; Partner Feedback</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <blockquote key={t.id} className="p-6 rounded-2xl border border-border/40 bg-card space-y-3">
                <div className="flex items-center gap-1 text-amber-500" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <footer className="text-xs font-bold text-foreground">
                  {t.clientName} &middot; <span className="text-muted-foreground font-normal">{t.clientRole}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
