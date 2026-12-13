import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Layers, Sparkles } from 'lucide-react';
import { PROFILE, SKILL_PILLARS } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200/80 bg-violet-100/60 px-3 py-1 font-mono text-xs font-semibold text-violet-800">
              <Layers className="h-3.5 w-3.5 text-violet-600" />
              01 · ABOUT &amp; CAPABILITIES
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Engineering clarity meets applied AI
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Built for product teams and hiring managers looking for someone who ships clean React
            frontends, reliable APIs, and purposeful AI workflows end to end.
          </p>
        </div>

        {/* Narrative Glass Card */}
        <div className="aero-glass bg-aero-dots relative mt-8 overflow-hidden rounded-3xl p-6 sm:p-8">
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                B.Tech CSE undergraduate building production-minded systems
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-[0.96rem]">
                I&apos;m <strong>{PROFILE.name}</strong>, a Computer Science &amp; Engineering student at{' '}
                <strong>{PROFILE.college}</strong> in <strong>{PROFILE.location}</strong>. Whether
                it&apos;s designing a child-safety learning game, streamlining citizen RTI &amp;
                civic workflows with AI, visualizing live Formula 1 telemetry, or orchestrating
                multi-step agentic simulations, I focus on turning ambitious ideas into crisp,
                deployable software.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 md:col-span-4">
              <div className="rounded-2xl border border-white/85 bg-white/75 p-4 shadow-sm">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-700">
                  Education
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900">{PROFILE.degree}</div>
                <div className="mt-0.5 text-xs text-slate-600">{PROFILE.college}</div>
              </div>
              <div className="rounded-2xl border border-white/85 bg-white/75 p-4 shadow-sm">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-700">
                  Deployment Stack
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900">
                  Vercel · Render · Supabase
                </div>
                <div className="mt-0.5 text-xs text-slate-600">
                  Production CI/CD &amp; Postgres RLS
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two Skill Pillar Cards */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {SKILL_PILLARS.map((pillar, idx) => {
            const isLavender = pillar.accent === 'lavender';
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="aero-glass-strong relative overflow-hidden rounded-3xl p-6 transition-shadow hover:shadow-glass-hover sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl ${
                    isLavender ? 'bg-violet-300/35' : 'bg-cyan-300/35'
                  }`}
                />

                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/90 shadow-sm ${
                      isLavender
                        ? 'bg-gradient-to-br from-violet-500 to-indigo-500 text-white'
                        : 'bg-gradient-to-br from-cyan-500 to-sky-500 text-white'
                    }`}
                  >
                    {isLavender ? <Code2 className="h-5 w-5" /> : <Cpu className="h-5 w-5" />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{pillar.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {pillar.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold shadow-sm transition hover:-translate-y-0.5 ${
                        isLavender
                          ? 'border-violet-200/80 bg-white/85 text-slate-800 hover:border-violet-300'
                          : 'border-cyan-200/80 bg-white/85 text-slate-800 hover:border-cyan-300'
                      }`}
                    >
                      <Sparkles
                        className={`h-3 w-3 ${isLavender ? 'text-violet-500' : 'text-cyan-500'}`}
                      />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
