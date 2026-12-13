import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  GraduationCap,
  Sparkles,
  Bot,
} from 'lucide-react';
import { PROFILE, HERO_METRICS } from '../data/portfolioData';

export default function Hero({ onOpenChat }) {
  const [avatarMissing, setAvatarMissing] = useState(false);

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          {/* Availability Pill */}
          <div className="aero-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-700">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-500" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          <p className="mt-3 text-lg font-semibold text-slate-800 sm:text-xl">
            {PROFILE.role}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[1.05rem]">
            {PROFILE.tagline}
          </p>

          {/* Meta badges */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-700">
            <span className="aero-glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-violet-600" />
              {PROFILE.college}
            </span>
            <span className="aero-glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5">
              <MapPin className="h-3.5 w-3.5 text-cyan-600" />
              {PROFILE.location}
            </span>
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="aero-pill-primary aero-shimmer inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.resumePath}
              download="Piyush_Sahu_Resume.pdf"
              className="aero-glass aero-shimmer inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:bg-white/90"
            >
              <Download className="h-4 w-4 text-cyan-600" />
              Download Resume
            </a>

            <button
              type="button"
              onClick={onOpenChat}
              className="inline-flex items-center gap-2 rounded-2xl border border-violet-200/90 bg-violet-50/80 px-4 py-3 text-sm font-semibold text-violet-800 shadow-sm transition hover:bg-violet-100/80"
            >
              <Bot className="h-4 w-4 text-violet-600" />
              Chat with PiyushAI
            </button>
          </div>

          {/* Metrics Strip */}
          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {HERO_METRICS.map((item) => (
              <div
                key={item.label}
                className="aero-glass rounded-2xl px-4 py-3.5 transition-shadow hover:shadow-glass-hover"
              >
                <div className="text-xl font-extrabold tracking-tight text-slate-900">
                  {item.value}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-slate-700">{item.label}</div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-500">{item.detail}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column — Frutiger Aero Portrait Glass Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
        >
          {/* Floating ambient glossy orbs */}
          <div
            aria-hidden="true"
            className="animate-float-slow pointer-events-none absolute -left-7 -top-7 h-24 w-24 rounded-full bg-gradient-to-br from-violet-300/70 via-white/80 to-cyan-300/60 shadow-orb blur-[0.5px]"
          />
          <div
            aria-hidden="true"
            className="animate-float-slower pointer-events-none absolute -bottom-6 -right-5 h-20 w-20 rounded-full bg-gradient-to-br from-cyan-300/75 via-white/85 to-indigo-300/65 shadow-orb"
          />

          <div className="aero-glass-strong relative overflow-hidden rounded-[2rem] p-3.5">
            {/* Specular highlight arc */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-2 h-14 rounded-full bg-gradient-to-b from-white/75 to-transparent"
            />

            <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[1.5rem] border border-white/85 bg-aqua-caustic">
              {!avatarMissing ? (
                <img
                  src={PROFILE.avatarPath}
                  alt={`${PROFILE.name} portrait`}
                  onError={() => setAvatarMissing(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="bg-aero-dots flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-100/90 via-indigo-50/90 to-cyan-100/90 p-6 text-center">
                  <div className="aero-pill-primary relative flex h-28 w-28 items-center justify-center rounded-[2rem] text-4xl font-extrabold tracking-tight text-white shadow-orb">
                    <span className="absolute inset-x-3 top-2 h-5 rounded-full bg-white/40 blur-[1px]" />
                    {PROFILE.initials}
                  </div>
                  <p className="mt-5 text-base font-bold text-slate-900">{PROFILE.name}</p>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    B.Tech CSE · TKREC, Hyderabad
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-white/80 bg-white/75 px-3 py-1 font-mono text-[11px] font-medium text-indigo-700">
                    <Sparkles className="h-3 w-3 text-cyan-600" />
                    Full-Stack &amp; Applied AI
                  </span>
                </div>
              )}
            </div>

            {/* Social quick dock inside frame */}
            <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-white/80 bg-white/65 px-3.5 py-2.5">
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-900">Connect with Piyush</p>
                <p className="truncate font-mono text-[11px] text-slate-500">
                  github.com/piyushsahu998877182
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Piyush Sahu GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white bg-white/85 text-slate-800 shadow-sm transition hover:scale-105 hover:text-indigo-700"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Piyush Sahu LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white bg-white/85 text-slate-800 shadow-sm transition hover:scale-105 hover:text-cyan-700"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
