'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertTriangle, Paperclip } from 'lucide-react';
import { mockTenants } from '@/lib/mockData';
import { getApiBaseUrl } from '@/lib/api';
import { useLanguage } from '@/components/LanguageContext';
import { trackAnalyticsEvent } from '@/components/ConsentAnalytics';

const ALLOWED_MIMES = ['application/pdf', 'image/png', 'image/jpeg'];
const MAX_FILE_BYTES = 5 * 1024 * 1024;

export default function ContactPage({ params }: { params: { tenantSlug: string } }) {
  const slug = params.tenantSlug;
  const tenant = mockTenants[slug] || mockTenants.demo;
  const { dict, locale } = useLanguage();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [attachment, setAttachment] = useState<{ name: string; type: string; size: number } | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{ id: string; status: string } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const file = e.target.files?.[0];
    if (!file) {
      setAttachment(null);
      return;
    }
    if (!ALLOWED_MIMES.includes(file.type)) {
      setErrorMsg('Unsupported file type. Only PDF, PNG, or JPEG files are permitted.');
      e.target.value = '';
      setAttachment(null);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setErrorMsg('File exceeds maximum allowed size of 5 MB.');
      e.target.value = '';
      setAttachment(null);
      return;
    }
    setAttachment({ name: file.name, type: file.type, size: file.size });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please provide a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Please provide enquiry details (at least 10 characters).');
      return;
    }
    if (!consentAccepted) {
      setErrorMsg('You must accept data protection consent before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${getApiBaseUrl()}/crm/enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Tenant-Slug': slug,
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          message: message.trim(),
          consentAccepted,
          locale,
          ...(attachment && {
            attachmentName: attachment.name,
            attachmentMime: attachment.type,
            attachmentSize: attachment.size,
          }),
        }),
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg = Array.isArray(payload.message)
          ? payload.message.join(', ')
          : payload.message || 'Unable to submit enquiry. Please review your input.';
        throw new Error(msg);
      }

      setSubmittedRecord({ id: payload.id || 'recorded', status: payload.status || 'PENDING' });
      trackAnalyticsEvent('enquiry_submitted', { tenantSlug: slug, locale, hasAttachment: Boolean(attachment) });
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setAttachment(null);
      setConsentAccepted(false);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Network error while dispatching enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-background min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4 space-y-8">
          <div className="space-y-3">
            <h1 className="text-3xl font-extrabold tracking-tight">{dict.contact.heading}</h1>
            <p className="text-muted-foreground leading-relaxed text-sm">{dict.contact.subtitle}</p>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4 p-4 rounded-xl border border-border/40 bg-card">
              <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-bold text-sm">{dict.contact.emailLabel}</h2>
                <p className="text-sm text-muted-foreground mt-1 break-all">{tenant.contactEmail}</p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-xl border border-border/40 bg-card">
              <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-bold text-sm">{dict.contact.phoneLabel}</h2>
                <p className="text-sm text-muted-foreground mt-1">{tenant.contactPhone}</p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-xl border border-border/40 bg-card">
              <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-bold text-sm">Regional Office</h2>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{tenant.address}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-8 p-8 rounded-2xl border border-border/40 bg-card shadow-sm">
          {submittedRecord ? (
            <div role="status" className="py-10 text-center space-y-4 max-w-md mx-auto">
              <CheckCircle2 className="h-14 w-14 text-emerald-500 mx-auto" aria-hidden="true" />
              <h2 className="text-2xl font-extrabold">{dict.contact.successTitle}</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Reference ID: <code className="font-mono font-bold text-foreground">{submittedRecord.id}</code> &middot; Status:{' '}
                <span className="font-semibold text-primary">{submittedRecord.status}</span>
              </p>
              <button
                type="button"
                onClick={() => setSubmittedRecord(null)}
                className="bg-primary text-primary-foreground font-semibold px-5 py-2.5 rounded-xl text-sm hover:opacity-90 transition-all shadow-md"
              >
                {dict.contact.successReset}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {errorMsg && (
                <div role="alert" className="flex items-start gap-2.5 p-4 rounded-xl border border-red-500/40 bg-red-500/10 text-red-600 dark:text-red-400 text-sm">
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="enquiry-name" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {dict.contact.nameLabel} *
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Amina Ochieng"
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="enquiry-email" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {dict.contact.emailLabel} *
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="amina@company.co.ke"
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="enquiry-phone" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {dict.contact.phoneLabel}
                </label>
                <input
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+254 700 000 000"
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="enquiry-message" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {dict.contact.messageLabel} *
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share property details, distributor region, or viewing window..."
                  className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="enquiry-attachment" className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{dict.contact.attachmentLabel}</span>
                </label>
                <input
                  id="enquiry-attachment"
                  name="attachment"
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg"
                  onChange={handleFileChange}
                  className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                />
                {attachment && (
                  <p className="text-xs text-emerald-600 font-medium">
                    Verified: {attachment.name} ({Math.round(attachment.size / 1024)} KB)
                  </p>
                )}
              </div>

              <div className="flex items-start gap-3 pt-1">
                <input
                  id="enquiry-consent"
                  name="consent"
                  type="checkbox"
                  checked={consentAccepted}
                  onChange={(e) => setConsentAccepted(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-border accent-primary"
                />
                <label htmlFor="enquiry-consent" className="text-xs text-muted-foreground leading-relaxed">
                  {dict.contact.consentLabel}
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl text-sm hover:opacity-90 disabled:opacity-60 transition-all shadow-md"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? dict.contact.submittingBtn : dict.contact.submitBtn}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
