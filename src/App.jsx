import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PortfolioChatbot from './components/PortfolioChatbot';

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden text-slate-900">
        {/* Ambient Frutiger Aero Texture & Floating Orbs Backdrop */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="bg-aero-grid absolute inset-0 opacity-65" />
          <div
            className="animate-float-slow absolute -left-24 top-16 h-80 w-80 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(167,139,250,0.42) 0%, rgba(196,181,253,0.16) 55%, transparent 75%)',
            }}
          />
          <div
            className="animate-float-slower absolute -right-20 top-40 h-96 w-96 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(34,211,238,0.34) 0%, rgba(103,232,249,0.15) 55%, transparent 75%)',
            }}
          />
          <div
            className="animate-float-slow absolute bottom-12 left-1/3 h-72 w-72 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(56,189,248,0.24) 0%, rgba(221,214,254,0.22) 55%, transparent 75%)',
            }}
          />
        </div>

        <Navbar onOpenChat={() => setIsChatOpen(true)} />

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
