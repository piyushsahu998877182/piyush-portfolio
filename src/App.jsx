import React, { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PortfolioChatbot from './components/PortfolioChatbot';

const AERO_BUBBLES = [
  { id: 1, size: 74, left: '6%', top: '14%', tone: 'cyan', blur: 'blur-[1px]', duration: 14, delay: 0 },
  { id: 2, size: 38, left: '14%', top: '34%', tone: 'lavender', blur: '', duration: 11, delay: 1.2 },
  { id: 3, size: 96, left: '84%', top: '10%', tone: 'lavender', blur: 'blur-[2px]', duration: 16, delay: 0.6 },
  { id: 4, size: 46, left: '76%', top: '26%', tone: 'cyan', blur: '', duration: 12, delay: 2.1 },
  { id: 5, size: 28, left: '46%', top: '12%', tone: 'cyan', blur: '', duration: 10, delay: 0.4 },
  { id: 6, size: 62, left: '91%', top: '44%', tone: 'cyan', blur: 'blur-[1.5px]', duration: 15, delay: 1.8 },
  { id: 7, size: 32, left: '22%', top: '56%', tone: 'lavender', blur: '', duration: 13, delay: 0.9 },
  { id: 8, size: 84, left: '5%', top: '68%', tone: 'cyan', blur: 'blur-[2px]', duration: 17, delay: 2.4 },
  { id: 9, size: 42, left: '64%', top: '52%', tone: 'lavender', blur: 'blur-[0.5px]', duration: 11.5, delay: 1.4 },
  { id: 10, size: 24, left: '34%', top: '76%', tone: 'cyan', blur: '', duration: 9.5, delay: 0.3 },
  { id: 11, size: 68, left: '88%', top: '74%', tone: 'lavender', blur: 'blur-[1.5px]', duration: 15.5, delay: 2.7 },
  { id: 12, size: 34, left: '54%', top: '86%', tone: 'cyan', blur: '', duration: 12.5, delay: 1.1 },
  { id: 13, size: 52, left: '18%', top: '90%', tone: 'lavender', blur: 'blur-[1px]', duration: 14.5, delay: 2.0 },
  { id: 14, size: 26, left: '72%', top: '92%', tone: 'cyan', blur: '', duration: 10.5, delay: 0.7 },
  { id: 15, size: 44, left: '39%', top: '40%', tone: 'lavender', blur: 'blur-[1px]', duration: 13.5, delay: 1.9 },
  { id: 16, size: 30, left: '94%', top: '24%', tone: 'cyan', blur: '', duration: 11, delay: 2.8 },
];

function AeroBubbles() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Architectural micro-grid */}
      <div className="bg-aero-grid absolute inset-0 opacity-75" />

      {/* Soft ambient radial wash */}
      <div
        className="animate-float-slow absolute -left-24 top-10 h-96 w-96 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(167,139,250,0.42) 0%, rgba(196,181,253,0.16) 55%, transparent 75%)',
        }}
      />
      <div
        className="animate-float-slower absolute -right-24 top-32 h-[26rem] w-[26rem] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(34,211,238,0.36) 0%, rgba(103,232,249,0.14) 55%, transparent 75%)',
        }}
      />
      <div
        className="animate-float-slow absolute bottom-8 left-1/3 h-80 w-80 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.24) 0%, rgba(221,214,254,0.24) 55%, transparent 75%)',
        }}
      />

      {/* Rising translucent bokeh glass spheres */}
      {AERO_BUBBLES.map((b) => {
        const bg =
          b.tone === 'cyan'
            ? 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92) 0%, rgba(103,232,249,0.34) 38%, rgba(34,211,238,0.12) 72%, rgba(255,255,255,0.45) 100%)'
            : 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92) 0%, rgba(196,181,253,0.36) 38%, rgba(139,92,246,0.12) 72%, rgba(255,255,255,0.45) 100%)';

        return (
          <motion.div
            key={b.id}
            animate={{
              y: [0, -26, 0],
              x: [0, b.id % 2 === 0 ? 10 : -10, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: b.duration,
              delay: b.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              width: b.size,
              height: b.size,
              left: b.left,
              top: b.top,
              background: bg,
              boxShadow:
                '0 12px 28px -8px rgba(56,189,248,0.22), inset 0 2px 6px rgba(255,255,255,0.9)',
              border: '1px solid rgba(255,255,255,0.72)',
            }}
            className={`absolute rounded-full opacity-75 ${b.blur}`}
          />
        );
      })}

      {/* Tactile SVG fractal noise grain */}
      <div className="bg-aero-noise absolute inset-0" />
    </div>
  );
}

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const sectionIds = ['about', 'projects', 'credentials', 'contact'];
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden text-slate-900">
        <AeroBubbles />

        <Navbar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          onOpenChat={() => setIsChatOpen(true)}
        />

        <main>
          <Hero onOpenChat={() => setIsChatOpen(true)} />
          <About />
          <Projects />
          <Credentials />
          <Contact />
        </main>

        <Footer />

        <PortfolioChatbot
          isOpen={isChatOpen}
          onToggle={() => setIsChatOpen((prev) => !prev)}
          onClose={() => setIsChatOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
