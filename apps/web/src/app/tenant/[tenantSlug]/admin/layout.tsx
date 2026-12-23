'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Building2, LogOut } from 'lucide-react';
import { mockTenants } from '@/lib/mockData';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const params = useParams();
  const slug = (params.tenantSlug as string) || 'demo';
  const tenant = mockTenants[slug] || mockTenants.demo;

  return (
    <div className="flex min-h-screen bg-slate-950 text-white font-sans w-full absolute inset-0 z-50 overflow-hidden">
      {/* Suppress public layout elements */}
      <style dangerouslySetInnerHTML={{ __html: `
        header, footer {
          display: none !important;
        }
      `}} />

      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900 flex flex-col justify-between shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-primary to-primary/80 flex items-center justify-center shadow-md">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-sm block leading-none truncate max-w-[150px]">
                {tenant.companyName}
              </span>
              <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">
                Portal Admin
              </span>
            </div>
          </div>

          <div className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold mb-4 px-2">
            Workspace
          </div>

          <nav className="space-y-1">
            <div className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl bg-slate-800/80 text-white shadow-sm border border-slate-700/50 cursor-pointer">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              Main Dashboard
            </div>
          </nav>
        </div>

        <div className="p-6 border-t border-slate-800">
          <Link
            href={`/tenant/${slug}`}
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-400 hover:text-white rounded-xl hover:bg-slate-800/50 transition-all"
          >
            <LogOut className="h-4 w-4" />
            Exit Dashboard
          </Link>
        </div>
      </aside>

      {/* Primary Dashboard Panel */}
      <main className="flex-grow flex flex-col bg-slate-950 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
