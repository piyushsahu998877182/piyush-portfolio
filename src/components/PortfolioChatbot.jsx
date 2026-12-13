import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, Sparkles, X, Loader2 } from 'lucide-react';
import { CHATBOT_SUGGESTIONS } from '../data/portfolioData';
import { sendChatMessage } from '../lib/supabase';

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi! I'm **PiyushAI**. Ask me about Piyush Sahu's 5 projects (**LumoUs**, **AI Civic Action Engine**, **F1 Paddock**, **Aegis.ai**, **Kairos.ai**), his tech stack, hackathons, or contact links.",
};

/**
 * Lightweight inline formatter supporting **bold** and https:// links safely without dangerouslySetInnerHTML.
 */
function FormattedMessage({ text }) {
  const lines = String(text || '').split('\n');

  const renderInline = (line, lineIdx) => {
    const tokenRegex = /(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g;
    const parts = line.split(tokenRegex);

    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={`${lineIdx}-${idx}`} className="font-semibold text-slate-900">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (/^https?:\/\//.test(part)) {
        return (
          <a
            key={`${lineIdx}-${idx}`}
            href={part}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-indigo-700 underline decoration-cyan-400 underline-offset-2 hover:text-cyan-700"
          >
            {part}
          </a>
        );
      }
      return <React.Fragment key={`${lineIdx}-${idx}`}>{part}</React.Fragment>;
    });
  };

  return (
    <div className="space-y-1">
      {lines.map((line, i) => (
        <p key={i} className="leading-relaxed">
          {renderInline(line, i)}
        </p>
      ))}
    </div>
  );
}

export default function PortfolioChatbot({ isOpen, onToggle, onClose }) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `sess-${Math.random().toString(36).slice(2, 10)}`);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isLoading]);

  const handleSend = async (overrideText) => {
    const text = (typeof overrideText === 'string' ? overrideText : input).trim();
    if (!text || isLoading) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', content: text };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);

    const res = await sendChatMessage({
      message: text,
      history: nextHistory.map((m) => ({ role: m.role, content: m.content })),
      sessionId,
    });

    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: res.reply,
      },
    ]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            role="dialog"
            aria-label="PiyushAI Portfolio Assistant"
            className="aero-glass-strong flex h-[30rem] w-[min(92vw,24rem)] flex-col overflow-hidden rounded-[2rem]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/85 bg-gradient-to-r from-violet-500/15 via-indigo-400/10 to-cyan-400/20 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="aero-pill-primary flex h-9 w-9 items-center justify-center rounded-full text-white">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-display flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
                    PiyushAI
                    <span className="inline-flex h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_6px_rgba(34,211,238,0.85)]" />
                  </div>
                  <div className="font-mono text-[10px] text-slate-600">
                    Portfolio &amp; Recruiter Assistant
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close PiyushAI chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/85 bg-white/80 text-slate-700 transition hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-xs sm:text-[13px]">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 shadow-sm ${
                        isUser
                          ? 'aero-pill-primary text-white'
                          : 'aero-glass text-slate-700'
                      }`}
                    >
                      {isUser ? <p>{msg.content}</p> : <FormattedMessage text={msg.content} />}
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="aero-glass inline-flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs text-slate-600">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-cyan-600" />
                    Thinking...
                  </div>
                </div>
              )}
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-white/75 bg-white/45 px-3 py-2">
              {CHATBOT_SUGGESTIONS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  disabled={isLoading}
                  className="shrink-0 rounded-full border border-white/95 bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-indigo-800 shadow-sm transition hover:bg-cyan-50"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2 border-t border-white/85 bg-white/75 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, or hiring..."
                className="flex-1 rounded-full border border-white bg-white/90 px-4 py-2 text-xs text-slate-900 placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-300/60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message to PiyushAI"
                className="aero-pill-primary inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition hover:scale-105 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Glossy Floating Orb Trigger */}
      <button
        type="button"
        onClick={onToggle}
        aria-label={isOpen ? 'Minimize PiyushAI chat' : 'Open PiyushAI chat'}
        className="aero-pill-primary aero-shimmer group relative flex items-center gap-2 rounded-full px-4 py-3 text-sm font-bold text-white shadow-orb transition-transform hover:scale-105"
      >
        <span className="absolute inset-x-3 top-1 h-2 rounded-full bg-white/40 blur-[1px]" />
        {isOpen ? <X className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
        <span>{isOpen ? 'Close' : 'PiyushAI'}</span>
      </button>
    </div>
  );
}
