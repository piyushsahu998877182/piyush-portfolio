import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  FolderGit2,
  Github,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const FILTERS = [
  { id: 'all', label: 'All', count: PROJECTS.length },
  {
    id: 'flagship',
    label: 'Flagship',
    count: PROJECTS.filter((p) => p.flagship).length,
  },
];

function getBentoSpan(index, total) {
  // Editorial asymmetric bento rhythm: 7+5, 5+7, and full-width spotlight for odd 5th card
  if (total === 5 && index === 4) {
    return 'lg:col-span-12';
  }
  const pattern = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];
  return pattern[index % pattern.length];
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects =
    activeFilter === 'flagship' ? PROJECTS.filter((p) => p.flagship) : PROJECTS;

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45 }}
        className="relative"
      >
        {/* Giant Translucent Outlined Section Watermark */}
        <div
          aria-hidden="true"
          className="font-display text-watermark-stroke pointer-events-none absolute -top-8 right-0 -z-10 select-none text-[6.5rem] font-extrabold leading-none sm:-top-10 sm:text-[9.5rem]"
        >
          02
        </div>

        {/* Header + Filter Tabs */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="aero-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-900">
              <FolderGit2 className="h-3.5 w-3.5 text-cyan-600" />
              02 · Selected Work
            </span>
            <h2 className="font-display group mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Selected{' '}
              <span className="text-stroke-aero-bold inline-block uppercase">Projects</span>
            </h2>
          </div>

          {/* Glossy Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="aero-glass inline-flex w-fit items-center gap-1 rounded-full p-1.5"
          >
            {FILTERS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    selected ? 'text-white' : 'text-slate-700 hover:text-indigo-700'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="projectFilterIndicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="aero-pill-primary absolute inset-0 rounded-full"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {tab.label}
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                        selected ? 'bg-white/25 text-white' : 'bg-white/85 text-slate-600'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <motion.div layout className="mt-9 grid gap-6 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const globalIndex = PROJECTS.findIndex((p) => p.id === project.id);
              const displayNumber = String((globalIndex >= 0 ? globalIndex : index) + 1).padStart(
                2,
                '0'
              );
              const spanClass = getBentoSpan(index, visibleProjects.length);
              const isSpotlight = visibleProjects.length === 5 && index === 4;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, delay: index * 0.04 }}
                  className={`aero-glass-strong aero-shimmer group relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-hover sm:p-7 ${spanClass}`}
                >
                  {/* Soft Top Gradient Aura */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-br ${project.gradient} opacity-65 transition-opacity group-hover:opacity-95`}
                  />

                  {/* Large Hollow Outlined Index Numeral in Top-Right Corner */}
                  <div
                    aria-hidden="true"
                    className="font-display text-stroke-aero pointer-events-none absolute right-6 top-4 z-0 select-none text-5xl font-extrabold leading-none opacity-80 transition-transform duration-300 group-hover:scale-105 sm:text-6xl"
                  >
                    {displayNumber}
                  </div>

                  <div
                    className={`relative z-10 ${
                      isSpotlight ? 'grid gap-6 lg:grid-cols-12 lg:items-start' : ''
                    }`}
                  >
                    <div className={isSpotlight ? 'lg:col-span-7' : ''}>
                      {/* Top Meta Row */}
                      <div className="flex flex-wrap items-center gap-2 pr-16">
                        <span className="rounded-full border border-white/95 bg-white/85 px-3 py-1 font-mono text-[11px] font-semibold text-slate-700 shadow-sm">
                          {project.category}
                        </span>

                        {project.flagship && (
                          <span className="aero-pill-primary inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-white">
                            <Sparkles className="h-3 w-3" />
                            Flagship
                          </span>
                        )}

                        {!project.liveUrl && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50/95 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                            <Clock className="h-3 w-3" />
                            Link Coming Soon
                          </span>
                        )}
                      </div>

                      {/* Title & Summary */}
                      <h3 className="font-display mt-4 pr-12 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[1.65rem]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                        {project.summary}
                      </p>
                    </div>

                    {/* Highlights */}
                    <ul
                      className={`space-y-2 ${
                        isSpotlight ? 'lg:col-span-5 lg:mt-10' : 'mt-4'
                      }`}
                    >
                      {project.highlights.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech + Action Footer */}
                  <div className="relative z-10 mt-6 flex flex-col justify-between gap-4 border-t border-white/80 pt-4 sm:flex-row sm:items-center">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/90 bg-white/80 px-3 py-1 font-mono text-[11px] font-medium text-slate-700 shadow-sm"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="aero-pill-primary aero-shimmer inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5"
                        >
                          Live Demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span
                          aria-label="Live deployment link coming soon"
                          className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50/90 px-4 py-2 text-xs font-semibold text-violet-800"
                        >
                          <Clock className="h-3.5 w-3.5 text-violet-600" />
                          Link Coming Soon
                        </span>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="aero-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:text-indigo-700"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}
