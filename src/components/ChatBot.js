'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCommentDots, FaTimes, FaPaperPlane, FaEnvelope } from 'react-icons/fa';
import { PERSONAL_INFO } from '@/utils/constants';
import { answer, GREETING, SUGGESTIONS } from '@/utils/chatbot';
import { CHAT_EVENT } from './Shortcuts';
import { BOT_NAMES, getSkin } from '@/utils/skin';

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([{ from: 'bot', ...GREETING }]);
  const ctxRef = useRef({});
  const [skin, setSkin] = useState('notebook');
  const botName = BOT_NAMES[skin] || 'Ask Jas';
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, typing, open]);

  useEffect(() => {
    const sync = () => setSkin(getSkin());
    sync();
    window.addEventListener('portfolio:skin', sync);
    return () => window.removeEventListener('portfolio:skin', sync);
  }, []);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(CHAT_EVENT, onOpen);
    return () => window.removeEventListener(CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const hasUser = messages.some((m) => m.from === 'user');
  const emailChat = () => {
    const lines = messages.map((m) => `${m.from === 'user' ? 'Me' : 'Assistant'}: ${m.text}`).join('\n\n');
    const body = `Hi Jaswanth,\n\nI was chatting with the assistant on your portfolio and would like to follow up.\n\n---\n${lines}`.slice(0, 1800);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Following up from your portfolio')}&body=${encodeURIComponent(body)}`;
  };

  const send = (text, projectId = null) => {
    const q = (text ?? input).trim();
    if (!q || typing) return;
    setMessages((m) => [...m, { from: 'user', text: q }]);
    setInput('');
    setTyping(true);
    const reply = answer(q, ctxRef.current, projectId);
    if (reply?.ctx) ctxRef.current = { ...ctxRef.current, ...reply.ctx };
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', ...reply }]);
      setTyping(false);
    }, 450);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={`${botName}, portfolio assistant`}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="fixed z-[60] bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[380px] h-[min(560px,calc(100vh-8rem))] flex flex-col rounded-2xl border border-dark-700/60 bg-dark-900/95 backdrop-blur-xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-dark-700/50">
              <div>
                <p className="text-sm font-semibold text-white">{botName}</p>
                <p className="text-[11px] text-gray-500">Automated assistant. Answers from this portfolio.</p>
              </div>
              <div className="flex items-center gap-1">
              {hasUser && (
                <button
                  onClick={emailChat}
                  aria-label="Email this chat to Jaswanth"
                  title="Email this chat to Jaswanth"
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  <FaEnvelope />
                </button>
              )}
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-cyan-400 transition-colors"
              >
                <FaTimes />
              </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 text-sm" aria-live="polite">
              {messages.map((m, i) => (
                <div key={i} className={m.from === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl whitespace-pre-line leading-relaxed ${
                      m.from === 'user'
                        ? 'bg-cyan-500 text-dark-950 rounded-br-md'
                        : 'bg-dark-800/80 text-gray-300 border border-dark-700/40 rounded-bl-md'
                    }`}
                  >
                    {m.text}
                    {m.cards && (
                      <div className="mt-3 space-y-2">
                        {m.cards.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            disabled={typing}
                            onClick={() => send(`Tell me about ${c.title}`, c.id)}
                            className="w-full text-left p-3 rounded-xl border border-dark-700/50 bg-dark-900/60 hover:border-cyan-500/40 transition-colors"
                          >
                            <span className="block text-sm font-semibold text-white">{c.title}</span>
                            <span className="block text-xs text-gray-400 mt-0.5">{c.tagline}</span>
                            <span className="block text-[11px] text-cyan-400 mt-1.5 uppercase tracking-wider">{c.metric}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {m.links && (
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {m.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target={l.href.startsWith('http') ? '_blank' : undefined}
                            rel="noopener noreferrer"
                            className="tag !text-xs hover:underline"
                          >
                            {l.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-md bg-dark-800/80 border border-dark-700/40 text-gray-500">
                    <span className="animate-pulse">Typing…</span>
                  </div>
                </div>
              )}
              {!typing && (() => {
                const last = messages[messages.length - 1];
                const chips = messages.length === 1 ? SUGGESTIONS : last.from === 'bot' ? last.chips : null;
                return chips?.length ? (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {chips.map((c) => (
                      <button key={c} onClick={() => send(c)} className="tag !text-xs cursor-pointer">
                        {c}
                      </button>
                    ))}
                  </div>
                ) : null;
              })()}
              <div ref={endRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="flex items-center gap-2 px-3 py-3 border-t border-dark-700/50"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={300}
                placeholder="Ask a question…"
                aria-label="Your question"
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-dark-950/60 border border-dark-700/50 text-sm text-white placeholder-gray-500 outline-none focus:border-cyan-500/50"
              />
              <button
                type="submit"
                aria-label="Send"
                disabled={!input.trim() || typing}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-cyan-500 text-dark-950 disabled:opacity-40 transition-opacity"
              >
                <FaPaperPlane className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        aria-label={open ? 'Close chat' : `Open ${botName}, chat assistant`}
        className="fixed z-[60] bottom-5 right-4 sm:right-6 w-14 h-14 rounded-full flex items-center justify-center text-dark-950 shadow-lg"
        style={{ background: 'linear-gradient(135deg, #14b8a6, #0ea5e9)', boxShadow: '0 8px 30px rgba(20,184,166,0.35)' }}
      >
        {open ? <FaTimes className="w-5 h-5" /> : <FaCommentDots className="w-6 h-6" />}
      </motion.button>
    </>
  );
}
