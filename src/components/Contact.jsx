import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { submitContactInquiry } from '../lib/supabase';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 1800);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    setStatus({ type: 'loading', text: 'Sending your message...' });
    const res = await submitContactInquiry(form);

    if (res.ok) {
      setStatus({ type: 'success', text: res.message });
      setForm({ name: '', email: '', subject: '', message: '' });
    } else {
      setStatus({
        type: 'error',
        text: res.error || 'Could not send message. Please email directly.',
      });
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject || 'Recruiter Inquiry — Piyush Sahu Portfolio'
  )}&body=${encodeURIComponent(
    form.message
      ? `Hi Piyush,\n\n${form.message}\n\nBest,\n${form.name || ''}`
      : 'Hi Piyush,\n\nI would love to connect regarding a software engineering / AI opportunity.'
  )}`;

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="relative"
      >
        {/* Giant Translucent Outlined Section Watermark */}
        <div
          aria-hidden="true"
          className="font-display text-watermark-stroke pointer-events-none absolute -top-8 right-0 -z-10 select-none text-[6.5rem] font-extrabold leading-none sm:-top-10 sm:text-[9.5rem]"
        >
          04
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="aero-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-900">
              <Mail className="h-3.5 w-3.5 text-cyan-600" />
              04 · Contact &amp; Hiring
            </span>
            <h2 className="font-display group mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Get in{' '}
              <span className="text-stroke-aero-bold inline-block uppercase">Touch</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Open to full-stack internships, software engineering roles, and applied AI builds. Reach
            out directly or send a message below.
          </p>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-12">
          {/* Direct Contact Card */}
          <div className="aero-glass-strong flex flex-col justify-between rounded-[2rem] p-6 sm:p-7 lg:col-span-5">
            <div>
              <h3 className="font-display text-lg font-extrabold text-slate-900">
                Direct Channels
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Fastest ways to reach {PROFILE.name} in {PROFILE.location}.
              </p>

              <div className="mt-6 space-y-3">
                {/* Email */}
                <div className="aero-glass flex items-center justify-between gap-2 rounded-2xl px-4 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Email
                      </div>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block truncate text-xs font-bold text-slate-900 hover:text-indigo-700 sm:text-sm"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/90 bg-white/90 text-slate-600 shadow-sm transition hover:text-indigo-700"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="aero-glass flex items-center justify-between gap-2 rounded-2xl px-4 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Phone
                      </div>
                      <a
                        href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                        className="block truncate text-xs font-bold text-slate-900 hover:text-cyan-700 sm:text-sm"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/90 bg-white/90 text-slate-600 shadow-sm transition hover:text-cyan-700"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="aero-glass flex items-center gap-3 rounded-2xl px-4 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Base
                    </div>
                    <div className="text-xs font-bold text-slate-900 sm:text-sm">
                      {PROFILE.location} · TKREC
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social + Resume Buttons */}
            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/80 pt-5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="aero-glass inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 py-2.5 text-xs font-bold text-slate-800 transition hover:-translate-y-0.5 hover:text-indigo-700"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="aero-glass inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 py-2.5 text-xs font-bold text-slate-800 transition hover:-translate-y-0.5 hover:text-cyan-700"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={PROFILE.resumePath}
                download="Piyush_Sahu_Resume.pdf"
                className="aero-pill-primary aero-shimmer inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold text-white transition hover:-translate-y-0.5 sm:w-auto sm:flex-1"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="aero-glass-strong rounded-[2rem] p-6 sm:p-7 lg:col-span-7"
          >
            <h3 className="font-display text-lg font-extrabold text-slate-900">Send a Message</h3>
            <p className="mt-1 text-sm text-slate-600">
              Inquiries are stored securely via the API &amp; Supabase so nothing gets missed.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Rivera"
                  className="mt-1.5 w-full rounded-2xl border border-white/95 bg-white/85 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-300/60"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Work or Personal Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="mt-1.5 w-full rounded-2xl border border-white/95 bg-white/85 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-300/60"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-semibold text-slate-700"
              >
                Role / Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Full-Stack / AI Internship Opportunity"
                className="mt-1.5 w-full rounded-2xl border border-white/95 bg-white/85 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-300/60"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-slate-700"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell Piyush about the role, team, or project..."
                className="mt-1.5 w-full resize-none rounded-2xl border border-white/95 bg-white/85 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-300/60"
              />
            </div>

            {status.type !== 'idle' && (
              <div
                role="status"
                className={`mt-4 flex items-start gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-medium ${
                  status.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50/95 text-emerald-800'
                    : status.type === 'error'
                      ? 'border-rose-200 bg-rose-50/95 text-rose-800'
                      : 'border-cyan-200 bg-cyan-50/95 text-cyan-900'
                }`}
              >
                {status.type === 'success' && (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                )}
                {status.type === 'error' && (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                )}
                {status.type === 'loading' && (
                  <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-cyan-600" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="aero-pill-primary aero-shimmer inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:opacity-60"
              >
                {status.type === 'loading' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                Send Inquiry
              </button>

              <a
                href={mailtoHref}
                className="aero-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:text-indigo-700"
              >
                <Mail className="h-3.5 w-3.5" />
                Open in Email
              </a>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
