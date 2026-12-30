'use client';

import { useState, useEffect, useRef, FormEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, X, Send, MessageCircle, Bot, Zap } from 'lucide-react';
import { siteConfig } from '@/lib/constants';
import { QUICK_CHIPS, matchLocalFaqReply, FaqAction } from '@/lib/faqReplies';

interface ChatMessage {
         id: string;
         role: 'user' | 'assistant';
         text: string;
         source?: 'local' | 'ai' | 'error';
         actions?: FaqAction[];
}

const WELCOME_MESSAGE: ChatMessage = {
         id: 'welcome',
         role: 'assistant',
         source: 'local',
         text: 'Namaste! 🙏 Main hoon **UtsavMate Hybrid Wedding Assistant**.\n\nQuick answers (Marriage Halls, Booking Steps, Vendor Signup) **instantly** milenge, aur custom budget ya wedding planning ke liye mera **AI Planner** help karega!',
};

const DEFAULT_WA_TEXT = 'Hi UtsavMate, I need help planning a wedding in Ara/Bhojpur.';

function buildWhatsAppUrl(query?: string): string {
         const text = query
                  ? `Hi UtsavMate, I need help with my wedding in Ara/Bhojpur: ${query}`
                  : DEFAULT_WA_TEXT;
         return `https://wa.me/91${siteConfig.supportPhone}?text=${encodeURIComponent(text)}`;
}

function renderFormattedText(text: string) {
         return text.split('\n').map((line, lineIdx, lines) => {
                  const parts = line.split(/(\*\*[^*]+\*\*)/g);
                  return (
                           <span key={lineIdx}>
                                    {parts.map((part, partIdx) =>
                                             part.startsWith('**') && part.endsWith('**') && part.length > 4 ? (
                                                      <strong key={partIdx} className="font-bold">
                                                               {part.slice(2, -2)}
                                                      </strong>
                                             ) : (
                                                      <span key={partIdx}>{part}</span>
                                             )
                                    )}
                                    {lineIdx < lines.length - 1 && <br />}
                           </span>
                  );
         });
}

export default function FloatingAssistant() {
         const pathname = usePathname();
         const [isOpen, setIsOpen] = useState(false);
         const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
         const [input, setInput] = useState('');
         const [isLoading, setIsLoading] = useState(false);
         const [lastUserQuery, setLastUserQuery] = useState('');
         const [sessionId, setSessionId] = useState('');

         const messagesEndRef = useRef<HTMLDivElement>(null);
         const inputRef = useRef<HTMLInputElement>(null);

         useEffect(() => {
                  try {
                           let id = sessionStorage.getItem('utsavmate_ai_session');
                           if (!id) {
                                    id = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
                                    sessionStorage.setItem('utsavmate_ai_session', id);
                           }
                           setSessionId(id);
                  } catch {
                           // Ignore storage restrictions
                  }
         }, []);

         useEffect(() => {
                  if (isOpen) {
                           messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
                           setTimeout(() => inputRef.current?.focus(), 120);
                  }
         }, [isOpen, messages, isLoading]);

         useEffect(() => {
                  const onKeyDown = (e: KeyboardEvent) => {
                           if (e.key === 'Escape' && isOpen) {
                                    setIsOpen(false);
                           }
                  };
                  window.addEventListener('keydown', onKeyDown);
                  return () => window.removeEventListener('keydown', onKeyDown);
         }, [isOpen]);

         const sendMessage = async (textToSend: string) => {
                  const trimmed = textToSend.trim();
                  if (!trimmed || isLoading) return;

                  setLastUserQuery(trimmed);

                  const userMsg: ChatMessage = {
                           id: `u_${Date.now()}`,
                           role: 'user',
                           text: trimmed,
                  };

                  const nextMessages = [...messages, userMsg];
                  setMessages(nextMessages);
                  setInput('');
                  setIsLoading(true);

                  // Layer 1: Check instant local FAQ / quick replies first (0 API calls)
                  const localMatch = matchLocalFaqReply(trimmed);
                  if (localMatch) {
                           setTimeout(() => {
                                    setMessages((prev) => [
                                             ...prev,
                                             {
                                                      id: `l_${Date.now()}`,
                                                      role: 'assistant',
                                                      source: 'local',
                                                      text: localMatch.reply,
                                                      actions: localMatch.actions,
                                             },
                                    ]);
                                    setIsLoading(false);
                           }, 300);
                           return;
                  }

                  // Layer 2: Call Gemini API only for custom / reasoning-heavy queries
                  try {
                           const history = nextMessages
                                    .filter((m) => m.id !== 'welcome' && m.source === 'ai')
                                    .slice(-6)
                                    .map((m) => ({ role: m.role, text: m.text }));

                           const res = await fetch('/api/assistant', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                             message: trimmed,
                                             history,
                                             sessionId,
                                    }),
                           });

                           const data = await res.json();
                           if (!res.ok) {
                                    throw new Error(data.error || 'Could not reach AI Planner');
                           }

                           setMessages((prev) => [
                                    ...prev,
                                    {
                                             id: `a_${Date.now()}`,
                                             role: 'assistant',
                                             source: 'ai',
                                             text: data.reply,
                                    },
                           ]);
                  } catch (err: unknown) {
                           const errMsg =
                                    err instanceof Error
                                             ? err.message
                                             : 'AI Planner is temporarily unavailable. Continue on WhatsApp for instant help!';
                           setMessages((prev) => [
                                    ...prev,
                                    {
                                             id: `e_${Date.now()}`,
                                             role: 'assistant',
                                             source: 'error',
                                             text: errMsg,
                                             actions: [
                                                      {
                                                               label: 'Continue on WhatsApp',
                                                               href: buildWhatsAppUrl(trimmed),
                                                               external: true,
                                                               variant: 'whatsapp',
                                                      },
                                             ],
                                    },
                           ]);
                  } finally {
                           setIsLoading(false);
                  }
         };

         const handleSubmit = (e: FormEvent) => {
                  e.preventDefault();
                  sendMessage(input);
         };

         const isVendorProfile = pathname?.startsWith('/vendor/');

         const renderActionButton = (action: FaqAction) => {
                  const baseClass =
                           action.variant === 'whatsapp'
                                    ? 'bg-[#25D366] hover:bg-[#20bd5a] text-white border-[#25D366]'
                                    : action.variant === 'gold'
                                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA8C2C] text-slate-950 border-[#D4AF37] hover:brightness-110'
                                    : 'bg-white/5 hover:bg-white/15 text-[#F4E4BC] border-[#D4AF37]/40';

                  const cls = `inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-lg border transition-all ${baseClass}`;

                  if (action.external) {
                           return (
                                    <a
                                             key={`${action.label}-${action.href}`}
                                             href={action.href}
                                             target="_blank"
                                             rel="noopener noreferrer"
                                             className={cls}
                                    >
                                             {action.variant === 'whatsapp' && <MessageCircle size={12} className="fill-white" />}
                                             {action.label}
                                    </a>
                           );
                  }

                  return (
                           <Link
                                    key={`${action.label}-${action.href}`}
                                    href={action.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cls}
                           >
                                    {action.label}
                           </Link>
                  );
         };

         return (
                  <div
                           className={`fixed right-4 bottom-4 md:bottom-5 md:right-5 z-50 flex flex-col items-end gap-3 ${
                                    isVendorProfile ? 'max-md:bottom-[88px]' : ''
                           }`}
                  >
                           {/* Chat Drawer */}
                           {isOpen && (
                                    <div
                                             role="dialog"
                                             aria-label="UtsavMate AI Wedding Assistant"
                                             className="bg-[#0F172A] border border-[#D4AF37]/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 max-md:fixed max-md:inset-x-3 max-md:bottom-[84px] max-md:w-auto max-md:max-w-none max-md:h-[65dvh] max-md:max-h-[65dvh] md:w-[360px] md:h-[480px] md:max-h-[calc(100vh-8rem)]"
                                    >
                                             {/* Header */}
                                             <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] border-b border-[#D4AF37]/30 px-4 py-3 flex items-center justify-between gap-2 shrink-0">
                                                      <div className="flex items-center gap-2.5 min-w-0">
                                                               <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#AA8C2C] flex items-center justify-center text-[#0F172A] shadow-md shrink-0">
                                                                        <Bot size={18} />
                                                               </div>
                                                               <div className="min-w-0">
                                                                        <div className="flex items-center gap-1.5">
                                                                                 <h3 className="text-sm font-bold text-white truncate !font-sans">
                                                                                          UtsavMate Planner
                                                                                 </h3>
                                                                                 <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#D4AF37]/20 text-[#F4E4BC] border border-[#D4AF37]/40">
                                                                                          AI
                                                                                 </span>
                                                                        </div>
                                                                        <p className="text-[11px] text-slate-300 truncate">
                                                                                 Ara &amp; Bhojpur Wedding Guide
                                                                        </p>
                                                               </div>
                                                      </div>

                                                      <div className="flex items-center gap-1.5 shrink-0">
                                                               <a
                                                                        href={buildWhatsAppUrl(lastUserQuery)}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        title="Book / Chat on WhatsApp"
                                                                        className="px-2.5 py-1.5 rounded-lg bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#4ade80] text-[11px] font-semibold flex items-center gap-1 transition-colors"
                                                               >
                                                                        <MessageCircle size={13} />
                                                                        <span className="hidden sm:inline">WhatsApp</span>
                                                               </a>
                                                               <button
                                                                        type="button"
                                                                        onClick={() => setIsOpen(false)}
                                                                        aria-label="Close AI Planner"
                                                                        className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                                                               >
                                                                        <X size={18} />
                                                               </button>
                                                      </div>
                                             </div>

                                             {/* Messages Area */}
                                             <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-950/60">
                                                      {messages.map((msg) => (
                                                               <div
                                                                        key={msg.id}
                                                                        className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                                                               >
                                                                        <div
                                                                                 className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap ${
                                                                                          msg.role === 'user'
                                                                                                   ? 'bg-gradient-to-br from-[#D4AF37] to-[#AA8C2C] text-slate-950 font-medium rounded-br-sm shadow-md'
                                                                                                   : msg.source === 'error'
                                                                                                   ? 'bg-rose-950/70 text-rose-100 border border-rose-500/40 rounded-bl-sm'
                                                                                                   : 'bg-[#1E293B] text-slate-100 border border-white/10 rounded-bl-sm'
                                                                                 }`}
                                                                        >
                                                                                 {msg.role === 'assistant' && msg.id !== 'welcome' && msg.source !== 'error' && (
                                                                                          <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#D4AF37] mb-1">
                                                                                                   {msg.source === 'local' ? (
                                                                                                            <>
                                                                                                                     <Zap size={10} /> Instant Guide
                                                                                                            </>
                                                                                                   ) : (
                                                                                                            <>
                                                                                                                     <Sparkles size={10} /> Gemini AI
                                                                                                            </>
                                                                                                   )}
                                                                                          </div>
                                                                                 )}
                                                                                 {renderFormattedText(msg.text)}

                                                                                 {msg.actions && msg.actions.length > 0 && (
                                                                                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                                                                                                   {msg.actions.map((action) => renderActionButton(action))}
                                                                                          </div>
                                                                                 )}
                                                                        </div>
                                                               </div>
                                                      ))}

                                                      {/* Quick-Reply Chips */}
                                                      {messages.length <= 2 && !isLoading && (
                                                               <div className="flex flex-wrap gap-1.5 pt-1">
                                                                        {QUICK_CHIPS.map((chip) => (
                                                                                 <button
                                                                                          key={chip.label}
                                                                                          type="button"
                                                                                          onClick={() => sendMessage(chip.label)}
                                                                                          className={`text-[11px] font-medium px-2.5 py-1.5 rounded-full border transition-colors flex items-center gap-1 ${
                                                                                                   chip.label === 'Contact / WhatsApp'
                                                                                                            ? 'bg-[#25D366]/15 border-[#25D366]/40 text-[#4ade80] hover:bg-[#25D366]/25'
                                                                                                            : 'bg-[#1E293B] border-[#D4AF37]/35 text-[#F4E4BC] hover:bg-[#D4AF37]/20'
                                                                                          }`}
                                                                                 >
                                                                                          {chip.mode === 'ai' && <Sparkles size={10} className="text-[#D4AF37]" />}
                                                                                          {chip.label}
                                                                                 </button>
                                                                        ))}
                                                               </div>
                                                      )}

                                                      {/* Typing Indicator */}
                                                      {isLoading && (
                                                               <div className="flex justify-start">
                                                                        <div className="bg-[#1E293B] border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                                                                                 <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce [animation-delay:-0.3s]"></span>
                                                                                 <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce [animation-delay:-0.15s]"></span>
                                                                                 <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce"></span>
                                                                        </div>
                                                               </div>
                                                      )}

                                                      <div ref={messagesEndRef} />
                                             </div>

                                             {/* Footer: Input + Pre-filled WhatsApp CTA */}
                                             <div className="bg-[#0F172A] border-t border-white/10 p-3 space-y-2 shrink-0">
                                                      <form onSubmit={handleSubmit} className="flex items-center gap-2">
                                                               <input
                                                                        ref={inputRef}
                                                                        type="text"
                                                                        value={input}
                                                                        onChange={(e) => setInput(e.target.value)}
                                                                        placeholder="Ask about halls, budget, checklist..."
                                                                        maxLength={600}
                                                                        disabled={isLoading}
                                                                        className="flex-1 bg-[#1E293B] text-white placeholder:text-slate-400 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-white/10 focus:border-[#D4AF37] outline-none transition-colors"
                                                               />
                                                               <button
                                                                        type="submit"
                                                                        disabled={isLoading || !input.trim()}
                                                                        aria-label="Send message"
                                                                        className="p-2.5 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#AA8C2C] text-slate-950 font-bold hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed transition-all shrink-0"
                                                               >
                                                                        <Send size={16} />
                                                               </button>
                                                      </form>

                                                      <a
                                                               href={buildWhatsAppUrl(lastUserQuery)}
                                                               target="_blank"
                                                               rel="noopener noreferrer"
                                                               className="w-full py-2 px-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                                                      >
                                                               <MessageCircle size={14} className="fill-white" />
                                                               Book / Chat on WhatsApp
                                                      </a>
                                             </div>
                                    </div>
                           )}

                           {/* Floating Vertical Stack (gap-3) */}
                           <div className="flex flex-col items-end gap-3">
                                    {/* Top: Compact Circular WhatsApp Button (hidden on mobile vendor pages to avoid duplicating MobileStickyCTA) */}
                                    <a
                                             href={buildWhatsAppUrl()}
                                             target="_blank"
                                             rel="noopener noreferrer"
                                             aria-label="Chat on WhatsApp"
                                             title="Chat with UtsavMate on WhatsApp"
                                             className={`w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-xl hover:scale-105 active:scale-95 transition-all items-center justify-center border border-white/20 ${
                                                      isVendorProfile ? 'hidden md:flex' : 'flex'
                                             }`}
                                    >
                                             <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                                             </svg>
                                    </a>

                                    {/* Bottom: Dark Navy & Gold AI Planner Button */}
                                    <button
                                             type="button"
                                             onClick={() => setIsOpen((prev) => !prev)}
                                             aria-expanded={isOpen}
                                             aria-label="Toggle AI Wedding Planner"
                                             className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-[#F4E4BC] border border-[#D4AF37]/70 shadow-2xl hover:shadow-[#D4AF37]/20 hover:scale-105 active:scale-95 transition-all"
                                    >
                                             <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#AA8C2C] text-[#0F172A] flex items-center justify-center shrink-0">
                                                      {isOpen ? <X size={14} /> : <Sparkles size={14} />}
                                             </span>
                                             <span className="text-xs sm:text-sm font-bold tracking-wide whitespace-nowrap">
                                                      AI Planner
                                             </span>
                                    </button>
                           </div>
                  </div>
         );
}
