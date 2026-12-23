'use client';

import React, { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { LOCALES, SupportedLocale } from '@/lib/i18n';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackAnalyticsEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    timestamp: new Date().toISOString(),
    ...params,
  });
}

export default function ConsentAnalytics({ locale = 'en' }: { locale?: SupportedLocale }) {
  const [consentState, setConsentState] = useState<'pending' | 'granted' | 'denied'>('pending');
  const dict = LOCALES[locale] || LOCALES.en;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.dataLayer = window.dataLayer || [];
    const saved = window.localStorage.getItem('hybo_consent_v2');
    if (saved === 'granted' || saved === 'denied') {
      setConsentState(saved);
      window.dataLayer.push({
        event: 'consent_update',
        analytics_storage: saved,
        ad_storage: 'denied',
      });
    } else {
      window.dataLayer.push({
        event: 'consent_default',
        analytics_storage: 'denied',
        ad_storage: 'denied',
        functionality_storage: 'granted',
        security_storage: 'granted',
      });
    }
  }, []);

  const handleChoice = (choice: 'granted' | 'denied') => {
    setConsentState(choice);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('hybo_consent_v2', choice);
      trackAnalyticsEvent('consent_update', {
        analytics_storage: choice,
        ad_storage: 'denied',
      });
    }
  };

  if (consentState !== 'pending') {
    return null;
  }

  return (
    <aside
      aria-label="Cookie and Analytics Consent"
      className="fixed bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4 md:left-6 md:right-auto md:max-w-md z-50 rounded-2xl border border-slate-700 bg-slate-950/95 text-white p-3.5 sm:p-5 shadow-2xl backdrop-blur-md"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-2">
          <h2 className="text-sm font-bold">{dict.consent.title}</h2>
          <p className="text-xs text-slate-300 leading-relaxed">{dict.consent.body}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => handleChoice('granted')}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-300"
            >
              {dict.consent.accept}
            </button>
            <button
              type="button"
              onClick={() => handleChoice('denied')}
              className="px-3.5 py-1.5 rounded-lg border border-slate-600 hover:bg-slate-800 text-slate-200 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              {dict.consent.decline}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
