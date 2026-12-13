import { createClient } from '@supabase/supabase-js';
import { PROFILE, PROJECTS, CREDENTIALS } from '../data/portfolioData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const rawApiBase = import.meta.env.VITE_API_BASE_URL || '';
const API_BASE_URL = rawApiBase.replace(/\/+$/, '');

export const supabase =
  supabaseUrl &&
  supabaseAnonKey &&
  !supabaseUrl.includes('your-project-id') &&
  !supabaseAnonKey.includes('your-supabase')
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

/**
 * Local client-side PiyushAI fallback when the Express API is offline or unreachable.
 */
export function generateClientPiyushAIReply(query) {
  const q = String(query || '').toLowerCase();

  if (/(contact|email|phone|reach|hire|recruiter|linkedin|github|social)/.test(q)) {
    return (
      `You can reach **${PROFILE.name}** directly:\n` +
      `• **Email:** ${PROFILE.email}\n` +
      `• **Phone:** ${PROFILE.phone}\n` +
      `• **GitHub:** ${PROFILE.github}\n` +
      `• **LinkedIn:** ${PROFILE.linkedin}\n\n` +
      `Or drop a note in the Contact form below!`
    );
  }

  if (/(lumous|lumo|child|safety|game)/.test(q)) {
    return `**LumoUs** *(Flagship)* is a child safety awareness game built to make safety education interactive. Live: https://lumo-us.vercel.app/`;
  }

  if (/(civic|rti|criminal|scheme|government)/.test(q)) {
    return `**AI Civic Action Engine** *(Flagship)* helps citizens navigate civic and criminal cases, generate RTI drafts, and apply for central schemes. Live: https://ai-civic-engine.vercel.app/`;
  }

  if (/(f1|paddock|formula|telemetry|race)/.test(q)) {
    return `**F1 Paddock** visualizes live Formula 1 data, drivers, and race metrics. Live: https://f1-paddock.ai.studio`;
  }

  if (/(aegis|simulation|task manager)/.test(q)) {
    return `**Aegis.ai** *(Flagship)* is a complex simulations task manager for orchestrating multi-step runs. Live: https://aegisai-psi.vercel.app/`;
  }

  if (/(kairos|campus)/.test(q)) {
    return `**Kairos.ai** *(Flagship)* is Piyush's campus management agentic AI system. Its live link is coming soon — source updates live on GitHub (${PROFILE.github}).`;
  }

  if (/(project|flagship|built|work|portfolio)/.test(q)) {
    const list = PROJECTS.map(
      (p, i) =>
        `${i + 1}. **${p.title}**${p.flagship ? ' *(Flagship)*' : ''} — ${p.summary} (${p.liveUrl || 'Link Coming Soon'})`
    ).join('\n');
    return `Here are Piyush's 5 projects:\n${list}`;
  }

  if (/(hackathon|event|competition|quantumarena|oosc|whycode4u|agenticx|iit|iiit|tkrec)/.test(q)) {
    const list = CREDENTIALS.map((c) => `• **${c.title}** — ${c.organizer}`).join('\n');
    return `Piyush's hackathons & tech events:\n${list}`;
  }

  if (/(skill|stack|tech|react|node|supabase|ai|agentic)/.test(q)) {
    return (
      `Piyush works across **Full-Stack Engineering** (React, Vite, Tailwind CSS, Node.js, Express, Supabase/PostgreSQL, REST APIs, Git/GitHub, Vercel & Render) ` +
      `and **AI & Agentic Systems** (LLM Workflows, Agentic AI Systems, Simulation & Task Orchestration, Conversational Chatbots, Interactive Data Visualization).`
    );
  }

  if (/(who|about|college|location|hyderabad|resume|education)/.test(q)) {
    return (
      `**Piyush Sahu** is a ${PROFILE.role} at **${PROFILE.college}** in **${PROFILE.location}**. ` +
      `You can download his 1-page resume from the Hero section or ask about any of his 5 projects!`
    );
  }

  return (
    `Hi! I'm **PiyushAI**. Ask me about Piyush Sahu's 5 projects (**LumoUs**, **AI Civic Action Engine**, **F1 Paddock**, **Aegis.ai**, **Kairos.ai**), ` +
    `his Full-Stack & Agentic AI skills, hackathons (**QuantumArena**, **OOSC 4.0**, **WhyCode4U**, **AgenticX**), or his contact details.`
  );
}

/**
 * Send chat message to backend `/api/chat` with automatic resilient client-side fallback.
 */
export async function sendChatMessage({ message, history = [], sessionId }) {
  const endpoint = `${API_BASE_URL}/api/chat`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history, sessionId }),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data?.reply) {
        return { ok: true, reply: data.reply, provider: data.provider || 'api' };
      }
    }
  } catch {
    // Fall through to resilient client-side fallback
  }

  const reply = generateClientPiyushAIReply(message);

  // Best-effort client-side Supabase logging if configured
  if (supabase) {
    try {
      await supabase.from('chatbot_logs').insert([
        {
          session_id: sessionId || 'web-client',
          user_message: message,
          assistant_reply: reply,
          provider: 'client-fallback',
        },
      ]);
    } catch {
      // Non-fatal
    }
  }

  return { ok: true, reply, provider: 'client-fallback' };
}

/**
 * Submit recruiter/visitor inquiry to backend `/api/contact`, falling back cleanly to Supabase direct insert
 * or local preview storage if backend & Supabase env vars are not yet configured.
 */
export async function submitContactInquiry({ name, email, subject, message }) {
  const payload = {
    name: name.trim(),
    email: email.trim(),
    subject: (subject || 'Recruiter / Collaboration Inquiry').trim(),
    message: message.trim(),
  };

  // 1. Try Express API first
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);

    const res = await fetch(`${API_BASE_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    const data = await res.json().catch(() => ({}));
    if (res.ok && data?.ok) {
      return {
        ok: true,
        mode: 'api',
        message: data.message || 'Message delivered! Piyush will get back to you shortly.',
      };
    }

    if (res.status === 400 && data?.error) {
      return { ok: false, error: data.error };
    }
  } catch {
    // Backend offline/unreachable — fall through to Supabase direct client
  }

  // 2. Fallback to direct Supabase client insert
  if (supabase) {
    try {
      const { error } = await supabase.from('contact_messages').insert([
        {
          ...payload,
          source: 'portfolio-client-fallback',
        },
      ]);
      if (!error) {
        return {
          ok: true,
          mode: 'supabase-direct',
          message: 'Message saved directly to Supabase! Piyush will reply soon.',
        };
      }
    } catch {
      // Fall through to local preview fallback
    }
  }

  // 3. Final graceful offline fallback so UX remains functional without a configured backend
  try {
    const existing = JSON.parse(localStorage.getItem('piyush_portfolio_inquiries') || '[]');
    existing.unshift({ ...payload, createdAt: new Date().toISOString() });
    localStorage.setItem('piyush_portfolio_inquiries', JSON.stringify(existing.slice(0, 20)));
  } catch {
    // Ignore storage quota issues
  }

  return {
    ok: true,
    mode: 'offline-local',
    message:
      'API server is offline right now, so your note was saved locally in this browser. For instant delivery, you can also click "Open in Email" below.',
  };
}
