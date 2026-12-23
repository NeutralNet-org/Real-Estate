'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import {
  mockTenants,
  mockAgents,
} from '@/lib/mockData';
import { getApiBaseUrl } from '@/lib/api';
import {
  Building,
  Calendar,
  User,
  TrendingUp,
  Star,
  Palette,
  Download,
  Lock,
  RefreshCw,
} from 'lucide-react';
import { PropertyStatus } from '@hybo/shared';

// Define localized types for the dashboard mock state
interface DashboardProperty {
  id: string;
  title: string;
  price: number;
  status: PropertyStatus;
  address: string;
  bedrooms?: number;
  bathrooms?: number;
  isFeatured?: boolean;
}

interface DashboardViewing {
  id: string;
  propertyTitle: string;
  clientName: string;
  clientEmail: string;
  agentName: string;
  date: string;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
  checkedIn?: boolean;
  checkedOut?: boolean;
}

interface DashboardEnquiry {
  id: string;
  clientName: string;
  email: string;
  message: string;
  date: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'RESOLVED';
}

export default function AdminPage() {
  const params = useParams();
  const slug = (params.tenantSlug as string) || 'demo';
  const tenant = mockTenants[slug] || mockTenants.demo;

  // 1. Sidebar Tab Selection State
  const [activeTab, setActiveTab] = useState<'overview' | 'properties' | 'viewings' | 'crm' | 'branding'>('overview');

  // 2. Interactive Mock States
  const [properties, setProperties] = useState<DashboardProperty[]>([
    {
      id: 'p-01',
      title: 'Modern Sunset Heights Villa',
      price: 1250000,
      status: PropertyStatus.AVAILABLE,
      address: '2840 Skyline Drive, Los Angeles',
      bedrooms: 4,
      bathrooms: 4.5,
      isFeatured: true,
    },
    {
      id: 'p-02',
      title: 'Downtown Core Loft Office',
      price: 3400,
      status: PropertyStatus.AVAILABLE,
      address: '88 Tech Boulevard, Suite 300, San Francisco',
      bedrooms: 0,
      bathrooms: 2,
      isFeatured: false,
    },
    {
      id: 'p-03',
      title: 'Charming Maple Suburb House',
      price: 680000,
      status: PropertyStatus.RENTED,
      address: '142 Maplewood Avenue, Los Angeles',
      bedrooms: 3,
      bathrooms: 2.5,
      isFeatured: false,
    },
  ]);

  const [viewings, setViewings] = useState<DashboardViewing[]>([
    {
      id: 'v-01',
      propertyTitle: 'Modern Sunset Heights Villa',
      clientName: 'Diana Prince',
      clientEmail: 'diana@themiscira.org',
      agentName: 'Sarah Connor',
      date: '2026-07-10 14:00',
      status: 'SCHEDULED',
      checkedIn: false,
      checkedOut: false,
    },
    {
      id: 'v-02',
      propertyTitle: 'Downtown Core Loft Office',
      clientName: 'Bruce Wayne',
      clientEmail: 'bruce@waynecorp.com',
      agentName: 'Marcus Wright',
      date: '2026-07-12 11:30',
      status: 'SCHEDULED',
      checkedIn: false,
      checkedOut: false,
    },
  ]);

  const [enquiries, setEnquiries] = useState<DashboardEnquiry[]>([
    {
      id: 'e-01',
      clientName: 'Clark Kent',
      email: 'clark@dailyplanet.com',
      message: 'Interested in booking a tour of the Sunset Heights Villa next Tuesday morning.',
      date: '2026-07-08 09:12',
      status: 'PENDING',
    },
    {
      id: 'e-02',
      clientName: 'Lois Lane',
      email: 'lois@dailyplanet.com',
      message: 'Could you verify the commercial lease terms for the Downtown Core Loft?',
      date: '2026-07-07 16:45',
      status: 'IN_PROGRESS',
    },
  ]);

  // 3. Dynamic Theme Settings Simulator + Live Auth/CRM Integration
  const [themePrimary, setThemePrimary] = useState(tenant.themeConfig.primaryHsl);
  const [token, setToken] = useState<string | null>(null);
  const [loginEmail, setLoginEmail] = useState('admin@apexrealty.com');
  const [loginPassword, setLoginPassword] = useState('Password123!');
  const [authError, setAuthError] = useState<string | null>(null);
  const [auditLogs, setAuditLogs] = useState<Array<{ id: string; action: string; entityName: string; createdAt: string }>>([]);
  const [liveMode, setLiveMode] = useState(false);

  const loadLiveCrm = async (jwt: string) => {
    try {
      const [enqRes, logRes] = await Promise.all([
        fetch(`${getApiBaseUrl()}/crm/enquiries`, {
          headers: { Authorization: `Bearer ${jwt}`, 'X-Tenant-Slug': slug },
        }),
        fetch(`${getApiBaseUrl()}/crm/audit-logs`, {
          headers: { Authorization: `Bearer ${jwt}`, 'X-Tenant-Slug': slug },
        }),
      ]);
      if (enqRes.ok) {
        const rows = await enqRes.json();
        setEnquiries(
          rows.map((r: any) => ({
            id: r.id,
            clientName: r.name,
            email: r.email,
            message: r.message,
            date: new Date(r.createdAt).toLocaleString(),
            status: r.status,
          })),
        );
        setLiveMode(true);
      }
      if (logRes.ok) {
        setAuditLogs(await logRes.json());
      }
    } catch {
      // Keep fallback UI state if API is offline
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved = window.localStorage.getItem('hybo_admin_jwt');
    if (saved) {
      setToken(saved);
      loadLiveCrm(saved);
    }
  }, [slug]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const res = await fetch(`${getApiBaseUrl()}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Tenant-Slug': slug },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.accessToken) {
        throw new Error(data.message || 'Invalid credentials');
      }
      setToken(data.accessToken);
      window.localStorage.setItem('hybo_admin_jwt', data.accessToken);
      await loadLiveCrm(data.accessToken);
    } catch (err: any) {
      setAuthError(err?.message || 'Unable to sign in');
    }
  };

  const handleExportCsv = async () => {
    if (!token) return;
    const res = await fetch(`${getApiBaseUrl()}/crm/enquiries/export`, {
      headers: { Authorization: `Bearer ${token}`, 'X-Tenant-Slug': slug },
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `enquiries-${slug}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    await loadLiveCrm(token);
  };

  // 4. Utility Toggles
  const toggleFeatured = (id: string) => {
    setProperties(prev => prev.map(p => p.id === id ? { ...p, isFeatured: !p.isFeatured } : p));
  };

  const updatePropertyStatus = (id: string, newStatus: PropertyStatus) => {
    setProperties(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));
  };

  const handleCheckIn = (id: string) => {
    setViewings(prev => prev.map(v => v.id === id ? { ...v, checkedIn: true } : v));
  };

  const handleCheckOut = (id: string) => {
    setViewings(prev => prev.map(v => v.id === id ? { ...v, checkedOut: true, status: 'COMPLETED' } : v));
  };

  const cancelViewing = (id: string) => {
    setViewings(prev => prev.map(v => v.id === id ? { ...v, status: 'CANCELLED' } : v));
  };

  const resolveEnquiry = async (id: string) => {
    if (token) {
      const res = await fetch(`${getApiBaseUrl()}/crm/enquiries/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          'X-Tenant-Slug': slug,
        },
        body: JSON.stringify({ status: 'RESOLVED' }),
      });
      if (res.ok) {
        await loadLiveCrm(token);
        return;
      }
    }
    setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status: 'RESOLVED' } : e));
  };

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-8 pb-16">
      {/* Dynamic Style injection for Theme Customization Simulator */}
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --primary: ${themePrimary};
        }
      `}} />

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">CMS &amp; Enquiry Register</h1>
          <p className="text-sm text-slate-400">
            White-label manager for <span className="text-primary font-semibold">{tenant.companyName}</span> ({slug})
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {token ? (
            <>
              <button
                type="button"
                onClick={() => loadLiveCrm(token)}
                className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-700 hover:bg-slate-800 px-3 py-2 rounded-xl text-xs font-semibold"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Refresh DB</span>
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-3.5 py-2 rounded-xl text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Export CSV</span>
              </button>
            </>
          ) : null}
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-sm">
            <span className={`h-2 w-2 rounded-full ${liveMode ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`} />
            <span>{liveMode ? 'Live PostgreSQL Sync' : 'Preview Mode'}</span>
          </div>
        </div>
      </div>

      {/* RBAC Admin Authentication Bar */}
      {!token && (
        <form onSubmit={handleAdminLogin} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-end gap-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-200 lg:mr-2">
            <Lock className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Admin Sign-In for Live PostgreSQL Register:</span>
          </div>
          <label className="flex-1 text-xs text-slate-400 space-y-1">
            <span>Email</span>
            <input
              type="email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
            />
          </label>
          <label className="flex-1 text-xs text-slate-400 space-y-1">
            <span>Password</span>
            <input
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
            />
          </label>
          <button
            type="submit"
            className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90"
          >
            Connect Live DB
          </button>
          {authError && <p className="text-xs text-red-400">{authError}</p>}
        </form>
      )}

      {/* Summary Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl flex items-center gap-4 hover:border-slate-700/60 transition-all">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <Building className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">Total Portfolio</span>
            <span className="text-2xl font-bold">{properties.length} Units</span>
          </div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl flex items-center gap-4 hover:border-slate-700/60 transition-all">
          <div className="h-12 w-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
            <Calendar className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">Pending Viewings</span>
            <span className="text-2xl font-bold">{viewings.filter(v => v.status === 'SCHEDULED').length} Scheduled</span>
          </div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl flex items-center gap-4 hover:border-slate-700/60 transition-all">
          <div className="h-12 w-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500">
            <User className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">Active Leads</span>
            <span className="text-2xl font-bold">{enquiries.filter(e => e.status !== 'RESOLVED').length} Tickets</span>
          </div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl flex items-center gap-4 hover:border-slate-700/60 transition-all">
          <div className="h-12 w-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">Projected Pipeline</span>
            <span className="text-2xl font-bold">$1,930,000</span>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation Bar */}
      <div className="flex border-b border-slate-800/60">
        <button 
          onClick={() => setActiveTab('overview')} 
          className={`px-6 py-3 font-medium text-sm border-b-2 transition-all ${activeTab === 'overview' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-white'}`}
        >
          Overview
        </button>
        <button 
          onClick={() => setActiveTab('properties')} 
          className={`px-6 py-3 font-medium text-sm border-b-2 transition-all ${activeTab === 'properties' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-white'}`}
        >
          Properties & Listings
        </button>
        <button 
          onClick={() => setActiveTab('viewings')} 
          className={`px-6 py-3 font-medium text-sm border-b-2 transition-all ${activeTab === 'viewings' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-white'}`}
        >
          Viewings Calendar
        </button>
        <button 
          onClick={() => setActiveTab('crm')} 
          className={`px-6 py-3 font-medium text-sm border-b-2 transition-all ${activeTab === 'crm' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-white'}`}
        >
          CRM Enquiries
        </button>
        <button 
          onClick={() => setActiveTab('branding')} 
          className={`px-6 py-3 font-medium text-sm border-b-2 transition-all ${activeTab === 'branding' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-white'}`}
        >
          Branding Settings
        </button>
      </div>

      {/* Active Tab Panels */}
      <div className="min-h-[400px]">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-slate-900/30 border border-slate-800/60 p-6 rounded-2xl">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Office Performance (Monthly Inbound Leads)
                </h3>
                {/* CSS Flex Layout Performance Chart Simulator */}
                <div className="h-48 flex items-end gap-6 pt-6 border-b border-slate-800 px-4">
                  <div className="flex-grow flex flex-col items-center gap-2 h-full justify-end">
                    <div className="w-full bg-slate-800 hover:bg-primary/80 transition-all rounded-t-lg h-[40%]" />
                    <span className="text-[10px] text-slate-500">April</span>
                  </div>
                  <div className="flex-grow flex flex-col items-center gap-2 h-full justify-end">
                    <div className="w-full bg-slate-800 hover:bg-primary/80 transition-all rounded-t-lg h-[65%]" />
                    <span className="text-[10px] text-slate-500">May</span>
                  </div>
                  <div className="flex-grow flex flex-col items-center gap-2 h-full justify-end">
                    <div className="w-full bg-slate-800 hover:bg-primary/80 transition-all rounded-t-lg h-[50%]" />
                    <span className="text-[10px] text-slate-500">June</span>
                  </div>
                  <div className="flex-grow flex flex-col items-center gap-2 h-full justify-end">
                    <div className="w-full bg-primary/20 border border-primary/50 hover:bg-primary transition-all rounded-t-lg h-[90%]" />
                    <span className="text-[10px] text-primary font-semibold">July (Current)</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/30 border border-slate-800/60 p-6 rounded-2xl space-y-4">
                <h3 className="text-lg font-bold">Workspace Audit Trail</h3>
                <div className="space-y-3">
                  {auditLogs.length > 0 ? (
                    auditLogs.slice(0, 6).map((log) => (
                      <div key={log.id} className="flex items-center justify-between text-xs border-b border-slate-800/60 pb-2">
                        <span className="text-slate-300 font-medium">{log.action} &middot; {log.entityName}</span>
                        <span className="text-slate-500">{new Date(log.createdAt).toLocaleString()}</span>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="flex items-center justify-between text-xs border-b border-slate-800/60 pb-2">
                        <span className="text-slate-400">Agent Sarah Connor rescheduled Diana Prince viewing</span>
                        <span className="text-slate-500">10m ago</span>
                      </div>
                      <div className="flex items-center justify-between text-xs border-b border-slate-800/60 pb-2">
                        <span className="text-slate-400">Enquiry submitted by Clark Kent</span>
                        <span className="text-slate-500">2h ago</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-slate-900/30 border border-slate-800/60 p-6 rounded-2xl space-y-6">
              <h3 className="text-lg font-bold">Active Office Roster</h3>
              <div className="space-y-4">
                {mockAgents[slug]?.map(agent => (
                  <div key={agent.id} className="flex items-center gap-3 bg-slate-900/55 p-3 border border-slate-800/60 rounded-xl">
                    <img src={agent.avatarUrl} alt={agent.name} className="h-10 w-10 rounded-full object-cover border border-primary/45" />
                    <div>
                      <span className="font-bold text-sm block leading-none">{agent.name}</span>
                      <span className="text-[10px] text-slate-400">{agent.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROPERTIES & LISTINGS */}
        {activeTab === 'properties' && (
          <div className="bg-slate-900/30 border border-slate-800/60 rounded-2xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400 bg-slate-900/60">
                  <th className="p-4">Featured</th>
                  <th className="p-4">Property details</th>
                  <th className="p-4">Address</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {properties.map(p => (
                  <tr key={p.id} className="hover:bg-slate-900/20 transition-all">
                    <td className="p-4">
                      <button onClick={() => toggleFeatured(p.id)} className="text-slate-500 hover:text-amber-500 transition-colors">
                        <Star className={`h-5 w-5 ${p.isFeatured ? 'text-amber-500 fill-amber-500' : ''}`} />
                      </button>
                    </td>
                    <td className="p-4 font-bold">{p.title}</td>
                    <td className="p-4 text-slate-400">{p.address}</td>
                    <td className="p-4">${p.price.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase ${
                        p.status === PropertyStatus.AVAILABLE ? 'bg-emerald-500/10 text-emerald-400' :
                        p.status === PropertyStatus.RENTED ? 'bg-blue-500/10 text-blue-400' :
                        p.status === PropertyStatus.MAINTENANCE ? 'bg-amber-500/10 text-amber-400' :
                        'bg-slate-800 text-slate-400'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button 
                        onClick={() => updatePropertyStatus(p.id, PropertyStatus.AVAILABLE)}
                        className="text-xs bg-slate-800 hover:bg-slate-700 px-2 py-1 rounded"
                      >
                        Set Available
                      </button>
                      <button 
                        onClick={() => updatePropertyStatus(p.id, PropertyStatus.MAINTENANCE)}
                        className="text-xs bg-slate-800 hover:bg-slate-700 px-2 py-1 rounded"
                      >
                        Set Maintenance
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: VIEWINGS CALENDAR */}
        {activeTab === 'viewings' && (
          <div className="bg-slate-900/30 border border-slate-800/60 rounded-2xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400 bg-slate-900/60">
                  <th className="p-4">Target Property</th>
                  <th className="p-4">Client</th>
                  <th className="p-4">Broker host</th>
                  <th className="p-4">Scheduled Date</th>
                  <th className="p-4">Attendance Status</th>
                  <th className="p-4 text-right">Verification actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {viewings.map(v => (
                  <tr key={v.id} className="hover:bg-slate-900/20 transition-all">
                    <td className="p-4 font-bold">{v.propertyTitle}</td>
                    <td className="p-4">
                      <div className="leading-none">
                        <span className="font-semibold block">{v.clientName}</span>
                        <span className="text-[10px] text-slate-500">{v.clientEmail}</span>
                      </div>
                    </td>
                    <td className="p-4 text-slate-400">{v.agentName}</td>
                    <td className="p-4 text-slate-400">{v.date}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase ${
                        v.status === 'SCHEDULED' ? 'bg-blue-500/10 text-blue-400' :
                        v.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-400' :
                        'bg-red-500/10 text-red-400'
                      }`}>
                        {v.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      {v.status === 'SCHEDULED' && (
                        <>
                          {!v.checkedIn ? (
                            <button 
                              onClick={() => handleCheckIn(v.id)}
                              className="text-xs bg-primary hover:opacity-90 px-3 py-1 rounded-lg text-white font-medium"
                            >
                              Check-In
                            </button>
                          ) : !v.checkedOut ? (
                            <button 
                              onClick={() => handleCheckOut(v.id)}
                              className="text-xs bg-emerald-600 hover:bg-emerald-500 px-3 py-1 rounded-lg text-white font-medium"
                            >
                              Check-Out
                            </button>
                          ) : (
                            <span className="text-xs text-slate-500">Concluded</span>
                          )}
                          <button 
                            onClick={() => cancelViewing(v.id)}
                            className="text-xs bg-red-650/15 border border-red-500/20 text-red-400 hover:bg-red-500/10 px-2 py-1 rounded-lg"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 4: CRM ENQUIRIES */}
        {activeTab === 'crm' && (
          <div className="bg-slate-900/30 border border-slate-800/60 rounded-2xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400 bg-slate-900/60">
                  <th className="p-4">Lead Source</th>
                  <th className="p-4">Contact</th>
                  <th className="p-4">Message Log</th>
                  <th className="p-4">Logged At</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Resolve</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {enquiries.map(e => (
                  <tr key={e.id} className="hover:bg-slate-900/20 transition-all">
                    <td className="p-4 font-bold">{e.clientName}</td>
                    <td className="p-4 text-slate-400">{e.email}</td>
                    <td className="p-4 text-slate-300 max-w-xs truncate">{e.message}</td>
                    <td className="p-4 text-slate-500">{e.date}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase ${
                        e.status === 'PENDING' ? 'bg-amber-500/10 text-amber-400' :
                        e.status === 'IN_PROGRESS' ? 'bg-blue-500/10 text-blue-400' :
                        'bg-emerald-500/10 text-emerald-400'
                      }`}>
                        {e.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {e.status !== 'RESOLVED' && (
                        <button 
                          onClick={() => resolveEnquiry(e.id)}
                          className="text-xs bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg border border-slate-700 text-white font-medium"
                        >
                          Resolve Lead
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 5: BRANDING ENGINE */}
        {activeTab === 'branding' && (
          <div className="bg-slate-900/30 border border-slate-800/60 p-8 rounded-2xl max-w-xl space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Palette className="h-5 w-5 text-primary" />
              Dynamic Brand Customizer
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Verify your multi-tenant design system. Selecting a custom primary HSL token dynamically shifts CSS style tokens for this tenant across the active viewport context.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Theme Preset HSL Config
                </label>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setThemePrimary('221.2 83.2% 53.3%')}
                    className="flex-grow bg-slate-900 border border-slate-800 hover:border-slate-700 px-4 py-2 rounded-xl text-xs flex items-center justify-between"
                  >
                    <span>Classic Blue (Demo)</span>
                    <span className="h-3 w-3 rounded-full bg-[#1b64da]" />
                  </button>
                  <button 
                    onClick={() => setThemePrimary('47.9 58.8% 53.1%')}
                    className="flex-grow bg-slate-900 border border-slate-800 hover:border-slate-700 px-4 py-2 rounded-xl text-xs flex items-center justify-between"
                  >
                    <span>Elegant Gold (Luxe)</span>
                    <span className="h-3 w-3 rounded-full bg-[#c0a23d]" />
                  </button>
                  <button 
                    onClick={() => setThemePrimary('142.1 76.2% 36.3%')}
                    className="flex-grow bg-slate-900 border border-slate-800 hover:border-slate-700 px-4 py-2 rounded-xl text-xs flex items-center justify-between"
                  >
                    <span>Emerald Green (Verde)</span>
                    <span className="h-3 w-3 rounded-full bg-[#10b981]" />
                  </button>
                </div>
              </div>

              <div className="border-t border-slate-800/80 pt-4">
                <span className="text-xs text-slate-400 block mb-2">Active Style Variable Preview</span>
                <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">Accent Button preview:</span>
                  </div>
                  <button className="bg-primary text-primary-foreground font-semibold px-4 py-2 rounded-lg text-xs hover:opacity-90 shadow-md shadow-primary/20">
                    Styled Dynamic Button
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
