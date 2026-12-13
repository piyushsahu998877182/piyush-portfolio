import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import { GoogleGenerativeAI } from '@google/generative-ai';

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Build allowed CORS origins from FRONTEND_URL / FRONTEND_ORIGIN + local dev defaults
const rawOrigins = [
  process.env.FRONTEND_URL,
  process.env.FRONTEND_ORIGIN,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
]
  .filter(Boolean)
  .flatMap((entry) => entry.split(',').map((s) => s.trim()))
  .filter(Boolean);

const allowedOrigins = new Set(rawOrigins);

app.use(
  cors({
    origin(origin, callback) {
      // Allow server-to-server, curl, or same-origin requests with no Origin header
      if (!origin || allowedOrigins.has(origin) || allowedOrigins.has('*')) {
        return callback(null, true);
      }
      // Also allow *.vercel.app previews if a Vercel FRONTEND_URL is configured
      if (origin.endsWith('.vercel.app') && [...allowedOrigins].some((o) => o.includes('vercel.app'))) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json({ limit: '1mb' }));

// Optional Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
const supabase =
  supabaseUrl &&
  supabaseKey &&
  !supabaseUrl.includes('your-project-id') &&
  !supabaseKey.includes('your-supabase')
    ? createClient(supabaseUrl, supabaseKey)
    : null;

// Optional Gemini client
const geminiApiKey = process.env.GEMINI_API_KEY;
const genAI =
  geminiApiKey && !geminiApiKey.includes('your-gemini') ? new GoogleGenerativeAI(geminiApiKey) : null;

const PIYUSH_KNOWLEDGE = {
  profile: {
    name: 'Piyush Sahu',
    role: 'B.Tech CSE Student & Full-Stack Developer',
    college: 'Teegala Krishna Reddy Engineering College (TKREC)',
    location: 'Hyderabad, India',
    email: 'piyushsahu998877@gmail.com',
    phone: '+91 8018094904',
    github: 'https://github.com/piyushsahu998877182',
    linkedin:
      'https://www.linkedin.com/in/piyush-sahu-34b17441b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  },
  skills: {
    fullStack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Supabase / PostgreSQL',
      'REST APIs',
      'Git & GitHub',
      'Vercel & Render Deployment',
    ],
    aiAndAgentic: [
      'LLM Workflows',
      'Agentic AI Systems',
      'Simulation & Task Orchestration',
      'Conversational Chatbots',
      'Interactive Data Visualization',
    ],
  },
  projects: [
    {
      name: 'LumoUs',
      flagship: true,
      summary: 'Interactive child safety awareness game built to teach safety intuition through engaging gameplay.',
      liveUrl: 'https://lumo-us.vercel.app/',
      githubUrl: 'https://github.com/piyushsahu998877182',
    },
    {
      name: 'AI Civic Action Engine',
      flagship: true,
      summary:
        'Applied AI platform helping everyday citizens navigate civic and criminal cases, draft RTI applications, and apply for central government schemes.',
      liveUrl: 'https://ai-civic-engine.vercel.app/',
      githubUrl: 'https://github.com/piyushsahu998877182',
    },
    {
      name: 'F1 Paddock',
      flagship: false,
      summary:
        'Live data representation and interactive visualization of Formula 1 telemetry, drivers, and race metrics.',
      liveUrl: 'https://f1-paddock.ai.studio',
      githubUrl: 'https://github.com/piyushsahu998877182',
    },
    {
      name: 'Aegis.ai',
      flagship: true,
      summary:
        'Complex simulations task manager designed for coordinating multi-step AI tasks and execution flows.',
      liveUrl: 'https://aegisai-psi.vercel.app/',
      githubUrl: 'https://github.com/piyushsahu998877182',
    },
    {
      name: 'Kairos.ai',
      flagship: true,
      summary:
        'Campus management agentic AI system built for intelligent campus workflows (live deployment coming soon).',
      liveUrl: null,
      githubUrl: 'https://github.com/piyushsahu998877182',
    },
  ],
  hackathons: [
    'QuantumArena at TKREC (Teegala Krishna Reddy Engineering College)',
    'OOSC 4.0 at IIIT Ahmedabad',
    'WhyCode4U Hackathon at IIT Guwahati',
    'AgenticX Hackathon at TKEM',
  ],
};

const SYSTEM_PROMPT = `You are PiyushAI, the official portfolio assistant for Piyush Sahu.
Keep responses crisp, helpful, accurate, and tailored for recruiters, engineering managers, and collaborators.
Only state facts from Piyush Sahu's verified profile below — do not invent companies, GPAs, or unlisted projects.

Profile:
- Name: ${PIYUSH_KNOWLEDGE.profile.name}
- Role: ${PIYUSH_KNOWLEDGE.profile.role}
- College: ${PIYUSH_KNOWLEDGE.profile.college}
- Location: ${PIYUSH_KNOWLEDGE.profile.location}
- Email: ${PIYUSH_KNOWLEDGE.profile.email}
- Phone: ${PIYUSH_KNOWLEDGE.profile.phone}
- GitHub: ${PIYUSH_KNOWLEDGE.profile.github}
- LinkedIn: ${PIYUSH_KNOWLEDGE.profile.linkedin}

Skills:
- Full-Stack Engineering: ${PIYUSH_KNOWLEDGE.skills.fullStack.join(', ')}
- AI & Agentic Systems: ${PIYUSH_KNOWLEDGE.skills.aiAndAgentic.join(', ')}

Projects:
${PIYUSH_KNOWLEDGE.projects
  .map(
    (p, i) =>
      `${i + 1}. ${p.name}${p.flagship ? ' (Flagship)' : ''}: ${p.summary} Live: ${p.liveUrl || 'Link Coming Soon'} | GitHub: ${p.githubUrl}`
  )
  .join('\n')}

Hackathons & Events:
${PIYUSH_KNOWLEDGE.hackathons.map((h) => `- ${h}`).join('\n')}`;

/**
 * Deterministic rich knowledge-base responder used when GEMINI_API_KEY is absent or fails.
 */
function generateKnowledgeBaseReply(query) {
  const q = String(query || '').toLowerCase();

  if (/(contact|email|phone|reach|hire|recruiter|linkedin|github|social)/.test(q)) {
    return (
      `You can reach **Piyush Sahu** directly via:\n` +
      `• **Email:** ${PIYUSH_KNOWLEDGE.profile.email}\n` +
      `• **Phone:** ${PIYUSH_KNOWLEDGE.profile.phone}\n` +
      `• **LinkedIn:** ${PIYUSH_KNOWLEDGE.profile.linkedin}\n` +
      `• **GitHub:** ${PIYUSH_KNOWLEDGE.profile.github}\n\n` +
      `You can also send a message right from the Contact section on this page.`
    );
  }

  if (/(lumous|lumo|child|safety|game)/.test(q)) {
    return `**LumoUs** (Flagship) is an interactive child safety awareness game built by Piyush to help children recognize and respond to safety scenarios. Live demo: https://lumo-us.vercel.app/`;
  }

  if (/(civic|rti|criminal|scheme|government)/.test(q)) {
    return `**AI Civic Action Engine** (Flagship) helps everyday citizens navigate civic and criminal cases, generate RTI drafts, and discover/apply for central schemes. Live demo: https://ai-civic-engine.vercel.app/`;
  }

  if (/(f1|paddock|formula|telemetry|race)/.test(q)) {
    return `**F1 Paddock** delivers live data representation and interactive visualization of Formula 1 race metrics, drivers, and telemetry. Live demo: https://f1-paddock.ai.studio`;
  }

  if (/(aegis|simulation|task manager)/.test(q)) {
    return `**Aegis.ai** (Flagship) is a complex simulations task manager built for orchestrating multi-step workflows and simulation pipelines. Live demo: https://aegisai-psi.vercel.app/`;
  }

  if (/(kairos|campus)/.test(q)) {
    return `**Kairos.ai** (Flagship) is Piyush's campus management agentic AI system. Its live deployment link is coming soon, and you can track Piyush's repositories on GitHub: ${PIYUSH_KNOWLEDGE.profile.github}`;
  }

  if (/(project|built|build|portfolio|flagship|work)/.test(q)) {
    return (
      `Piyush has shipped 5 featured projects (4 Flagship):\n` +
      `1. **LumoUs** *(Flagship)* — Child safety awareness game (lumo-us.vercel.app)\n` +
      `2. **AI Civic Action Engine** *(Flagship)* — Civic/criminal case aid, RTI drafts & central schemes (ai-civic-engine.vercel.app)\n` +
      `3. **F1 Paddock** — Live Formula 1 data & driver metrics visualization (f1-paddock.ai.studio)\n` +
      `4. **Aegis.ai** *(Flagship)* — Complex simulations task manager (aegisai-psi.vercel.app)\n` +
      `5. **Kairos.ai** *(Flagship)* — Campus management agentic AI system (Link Coming Soon)`
    );
  }

  if (/(hackathon|competition|event|tkrec|iiit|iit|agenticx|quantumarena|oosc|whycode4u)/.test(q)) {
    return (
      `Piyush has actively competed in and attended major hackathons & tech events:\n` +
      `• **QuantumArena at TKREC** (Teegala Krishna Reddy Engineering College)\n` +
      `• **OOSC 4.0** at IIIT Ahmedabad\n` +
      `• **WhyCode4U Hackathon** at IIT Guwahati\n` +
      `• **AgenticX Hackathon** at TKEM`
    );
  }

  if (/(skill|stack|tech|react|node|supabase|ai|agentic|backend|frontend)/.test(q)) {
    return (
      `Piyush specializes in two core pillars:\n` +
      `• **Full-Stack Engineering:** React, Vite, Tailwind CSS, Node.js, Express, Supabase/PostgreSQL, REST APIs, Git/GitHub, Vercel & Render.\n` +
      `• **AI & Agentic Systems:** LLM Workflows, Agentic AI Systems, Simulation & Task Orchestration, Conversational Chatbots, and Interactive Data Visualization.`
    );
  }

  if (/(who|about|piyush|college|education|location|hyderabad|resume)/.test(q)) {
    return (
      `**Piyush Sahu** is a B.Tech CSE student at **Teegala Krishna Reddy Engineering College (TKREC)** based in **Hyderabad, India**. ` +
      `He builds full-stack web apps and applied agentic AI systems—spanning flagship builds like **LumoUs**, **AI Civic Action Engine**, **Aegis.ai**, and **Kairos.ai**. ` +
      `You can download his 1-page resume directly from the Hero section.`
    );
  }

  return (
    `Hi! I'm **PiyushAI**. I can tell you about Piyush Sahu's 5 projects (**LumoUs**, **AI Civic Action Engine**, **F1 Paddock**, **Aegis.ai**, **Kairos.ai**), ` +
    `his Full-Stack & Agentic AI stack, his hackathons (**IIT Guwahati**, **IIIT Ahmedabad**, **TKREC**, **TKEM**), or share his contact & LinkedIn/GitHub details. What would you like to explore?`
  );
}

/**
 * Safely log chatbot interactions to Supabase without breaking the response path.
 */
async function logChatSafely({ sessionId, userMessage, assistantReply, provider }) {
  if (!supabase) return;
  try {
    await supabase.from('chatbot_logs').insert([
      {
        session_id: sessionId || 'anonymous',
        user_message: userMessage,
        assistant_reply: assistantReply,
        provider,
      },
    ]);
  } catch (err) {
    console.warn('[chatbot_logs] non-fatal logging error:', err?.message || err);
  }
}

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'piyush-sahu-portfolio-api',
    aiConfigured: Boolean(genAI),
    supabaseConfigured: Boolean(supabase),
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history = [], sessionId = 'web-session' } = req.body || {};
    const trimmed = typeof message === 'string' ? message.trim() : '';

    if (!trimmed) {
      return res.status(400).json({ ok: false, error: 'Message is required.' });
    }

    let reply = '';
    let provider = 'knowledge-base';

    if (genAI) {
      try {
        const model = genAI.getGenerativeModel({
          model: 'gemini-2.0-flash',
          systemInstruction: SYSTEM_PROMPT,
        });

        const formattedHistory = Array.isArray(history)
          ? history
              .slice(-8)
              .filter((m) => m && typeof m.content === 'string' && (m.role === 'user' || m.role === 'assistant'))
              .map((m) => ({
                role: m.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: m.content }],
              }))
          : [];

        const chat = model.startChat({ history: formattedHistory });
        const result = await chat.sendMessage(trimmed);
        const text = result?.response?.text?.();
        if (text && text.trim()) {
          reply = text.trim();
          provider = 'gemini-2.0-flash';
        }
      } catch (aiErr) {
        console.warn('[PiyushAI] Gemini fallback triggered:', aiErr?.message || aiErr);
      }
    }

    if (!reply) {
      reply = generateKnowledgeBaseReply(trimmed);
      provider = 'knowledge-base';
    }

    // Fire-and-forget safe logging
    logChatSafely({
      sessionId,
      userMessage: trimmed,
      assistantReply: reply,
      provider,
    });

    return res.json({ ok: true, reply, provider });
  } catch (err) {
    console.error('[/api/chat] error:', err);
    return res.status(500).json({
      ok: false,
      error: 'Unable to process chat request right now.',
    });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {};

    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim() : '';
    const cleanSubject =
      typeof subject === 'string' && subject.trim()
        ? subject.trim()
        : 'Recruiter / Collaboration Inquiry';
    const cleanMessage = typeof message === 'string' ? message.trim() : '';

    if (cleanName.length < 2) {
      return res.status(400).json({ ok: false, error: 'Please enter your name (at least 2 characters).' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
    }
    if (cleanMessage.length < 5) {
      return res.status(400).json({ ok: false, error: 'Please include a short message (at least 5 characters).' });
    }

    if (!supabase) {
      return res.status(503).json({
        ok: false,
        error: 'Backend database is not configured yet.',
      });
    }

    const { data, error } = await supabase
      .from('contact_messages')
      .insert([
        {
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
          source: 'portfolio-api',
        },
      ])
      .select('id, created_at')
      .single();

    if (error) {
      console.error('[/api/contact] Supabase insert error:', error);
      return res.status(500).json({ ok: false, error: 'Failed to save message to Supabase.' });
    }

    return res.status(201).json({
      ok: true,
      id: data?.id || null,
      createdAt: data?.created_at || new Date().toISOString(),
      message: 'Thanks for reaching out! Piyush will get back to you shortly.',
    });
  } catch (err) {
    console.error('[/api/contact] unexpected error:', err);
    return res.status(500).json({ ok: false, error: 'Internal server error.' });
  }
});

app.listen(PORT, () => {
  console.log(`Piyush Sahu Portfolio API running on http://localhost:${PORT}`);
});
