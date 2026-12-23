'use client';

import React, { useEffect, useState } from 'react';
import { Search, MapPin, Grid, Layers, SlidersHorizontal, RefreshCw } from 'lucide-react';
import { mockProperties } from '@/lib/mockData';
import { PropertyType, PropertyStatus } from '@hybo/shared';

export default function PropertiesPage({ params }: { params: { tenantSlug: string } }) {
  const slug = params.tenantSlug;
  const rawProperties = mockProperties[slug] || mockProperties.demo;

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [maxPrice, setMaxPrice] = useState<number>(20000000); // High default
  const [minBeds, setMinBeds] = useState<string>('ALL');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sp = new URLSearchParams(window.location.search);
    const q = sp.get('search');
    const t = sp.get('type');
    const b = sp.get('bedrooms');
    if (q) setSearchTerm(q);
    if (t) setTypeFilter(t);
    if (b) setMinBeds(b);
  }, []);

  // Filter Logic
  const filtered = rawProperties.filter((item) => {
    const matchesSearch = 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.city.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = typeFilter === 'ALL' || item.propertyType === typeFilter;
    const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;
    const matchesPrice = item.price <= maxPrice;
    
    const matchesBeds = 
      minBeds === 'ALL' || 
      (item.bedrooms !== undefined && item.bedrooms >= parseInt(minBeds));

    return matchesSearch && matchesType && matchesStatus && matchesPrice && matchesBeds;
  });

  const handleReset = () => {
    setSearchTerm('');
    setTypeFilter('ALL');
    setStatusFilter('ALL');
    setMaxPrice(20000000);
    setMinBeds('ALL');
  };

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6 space-y-10">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Search Available Properties</h1>
          <p className="text-muted-foreground mt-2">Filter and inspect commercial assets, luxury estates, and houses in your region.</p>
        </div>

        {/* Filter Controls Widget */}
        <div className="p-6 rounded-2xl border border-border/40 bg-card shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-border/40 text-sm font-bold uppercase tracking-wider text-foreground">
            <SlidersHorizontal className="h-4 w-4 text-primary" />
            <span>Search Filters</span>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {/* Search Term */}
            <div className="space-y-2">
              <label htmlFor="prop-search" className="text-xs font-bold text-muted-foreground uppercase">Keyword Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <input
                  id="prop-search"
                  type="text"
                  placeholder="e.g. Skyline, Seattle"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-muted/30 border border-border/30 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            {/* Property Type */}
            <div className="space-y-2">
              <label htmlFor="prop-type" className="text-xs font-bold text-muted-foreground uppercase">Property Type</label>
              <select
                id="prop-type"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full bg-muted/30 border border-border/30 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
              >
                <option value="ALL">All Types</option>
                {Object.values(PropertyType).map((t) => (
                  <option key={t} value={t}>{t.replace('_', ' ')}</option>
                ))}
              </select>
            </div>

            {/* Bedrooms */}
            <div className="space-y-2">
              <label htmlFor="prop-beds" className="text-xs font-bold text-muted-foreground uppercase">Minimum Bedrooms</label>
              <select
                id="prop-beds"
                value={minBeds}
                onChange={(e) => setMinBeds(e.target.value)}
                className="w-full bg-muted/30 border border-border/30 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
              >
                <option value="ALL">Any Bedrooms</option>
                <option value="1">1+ Bedrooms</option>
                <option value="2">2+ Bedrooms</option>
                <option value="3">3+ Bedrooms</option>
                <option value="4">4+ Bedrooms</option>
              </select>
            </div>

            {/* Price Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-muted-foreground uppercase">
                <label htmlFor="prop-max-price">Max Price</label>
                <span className="text-primary font-bold">${maxPrice.toLocaleString()}</span>
              </div>
              <input
                id="prop-max-price"
                type="range"
                min="1000"
                max="20000000"
                step="50000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={handleReset}
              className="px-4 py-2 text-sm font-semibold hover:bg-muted rounded-xl transition-all flex items-center gap-2 border border-border/30"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Reset Filters</span>
            </button>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center text-sm text-muted-foreground">
          <span>Found <span className="font-semibold text-foreground">{filtered.length}</span> properties</span>
          <div className="flex gap-2">
            <button className="p-2 bg-primary/10 text-primary rounded-lg" title="Grid View">
              <Grid className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Property Grid */}
        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-8">
            {filtered.map((item) => (
              <div key={item.id} className="group rounded-2xl border border-border/40 overflow-hidden bg-card hover:shadow-xl transition-all duration-300">
                <div className="relative h-60 w-full overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {item.propertyType}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {item.status.replace('_', ' ')}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span>{item.address}, {item.city}</span>
                    </p>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between border-t border-border/40 pt-4">
                    <span className="font-extrabold text-lg text-primary">
                      ${item.price.toLocaleString()}
                      {item.propertyType === 'OFFICE' && <span className="text-xs font-normal text-muted-foreground">/mo</span>}
                    </span>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground font-medium">
                      {item.bedrooms && <span>{item.bedrooms} Bed</span>}
                      {item.bathrooms && <span>{item.bathrooms} Bath</span>}
                      {item.sizeSqft && <span>{item.sizeSqft} Sqft</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center border border-dashed border-border/60 rounded-2xl space-y-4 max-w-md mx-auto">
            <Layers className="h-10 w-10 text-muted-foreground/60 mx-auto" />
            <h3 className="font-bold text-lg">No Properties Match Your Criteria</h3>
            <p className="text-sm text-muted-foreground">
              Try adjusting the pricing sliders, choosing another property category, or clearing keyword search terms.
            </p>
            <button
              onClick={handleReset}
              className="bg-primary text-primary-foreground font-semibold px-4 py-2 rounded-xl text-sm hover:opacity-95 transition-all shadow-md"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
