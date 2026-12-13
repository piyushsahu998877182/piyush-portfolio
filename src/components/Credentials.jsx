import React from 'react';
import { motion } from 'framer-motion';
import { Award, MapPin, Trophy } from 'lucide-react';
import { CREDENTIALS } from '../data/portfolioData';

export default function Credentials() {
  return (
    <section id="credentials" className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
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
          03
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="aero-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-800">
              <Trophy className="h-3.5 w-3.5 text-violet-600" />
              03 · Hackathons &amp; Events
            </span>
            <h2 className="font-display group mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Hackathons &amp;{' '}
              <span className="text-stroke-aero-bold inline-block uppercase">Milestones</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Rapid prototyping, collaborative problem solving, and shipping working AI/full-stack
            demos under real-world hackathon pressure.
          </p>
        </div>

        <div className="bg-aero-grid aero-glass mt-9 rounded-[2.25rem] p-4 sm:p-6">
          <div className="grid gap-5 lg:grid-cols-12">
            {CREDENTIALS.map((item, idx) => {
              const spanPattern = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];
              const spanClass = spanPattern[idx % spanPattern.length];
              const indexLabel = String(idx + 1).padStart(2, '0');

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className={`aero-glass-strong aero-shimmer group relative overflow-hidden rounded-[1.85rem] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-hover ${spanClass}`}
                >
                  {/* Hollow Outlined Numeral Watermark */}
                  <div
                    aria-hidden="true"
                    className="font-display text-stroke-aero pointer-events-none absolute right-5 top-4 select-none text-4xl font-extrabold leading-none opacity-70 transition-transform duration-300 group-hover:scale-105"
                  >
                    {indexLabel}
                  </div>

                  <div className="relative z-10 flex items-center gap-3 pr-14">
                    <div className="aero-pill-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white">
                      <Award className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-white/95 bg-white/85 px-3 py-1 font-mono text-[11px] font-semibold text-indigo-700 shadow-sm">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="font-display relative z-10 mt-4 text-xl font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <div className="relative z-10 mt-1.5 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
                    <span>{item.organizer}</span>
                    <span className="text-slate-400">•</span>
                    <span className="inline-flex items-center gap-1 text-cyan-700">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </span>
                  </div>
                  <p className="relative z-10 mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
