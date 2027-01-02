import { useState, useRef, useEffect } from 'react';
import { X, Send, ArrowUpRight, Phone, MessageCircle, Clock } from 'lucide-react';
import {
  EVENTS,
  FEST_INFO,
  TEAM_CATEGORIES,
  buildCallUrl,
  buildWhatsAppUrl,
  formatDateTime,
  formatPrizeSummary,
  getRegistrationState,
} from '../data/efexData';

const QUICK_CHIPS = [
  'Events',
  'Registration',
  'Guidelines',
  'Schedule',
  'Fees',
  'Prizes',
  'Coordinators',
];

function findMatchingEvents(query) {
  const q = query.toLowerCase();
  const matches = [];
  for (const ev of EVENTS) {
    if (
      (ev.id === 'efootball' && /(e-?football|football|pes|\b0?1\b)/.test(q)) ||
      (ev.id === 'auction' && /(auction|bid|\b0?2\b)/.test(q)) ||
      (ev.id === 'ace-of-fate' && /(ace|fate|escape|room|\b0?3\b)/.test(q)) ||
      (ev.id === 'casino-games' && /(casino|cards|chips|betting|real.?money|\b0?4\b)/.test(q)) ||
      (ev.id === 'mini-militia' && /(mini|militia|\b0?5\b)/.test(q)) ||
      (ev.id === 'crorepathy' && /(crorepathy|crore|quiz|buzzer|\b0?6\b)/.test(q)) ||
      (ev.id === 'mathematics-presentation' && /(math|maths|mathematics|\b0?7\b)/.test(q)) ||
      (ev.id === 'computer-science-presentation' && /(computer|\bcs\b|code|brackets|\b0?8\b)/.test(q))
    ) {
      matches.push(ev);
    }
  }
  return matches;
}

/**
 * Strictly grounded EFEX 2027 website-only assistant.
 * Answers ONLY from src/data/efexData.js (events, registration, guidelines,
 * dates, times, deadlines, fees, prizes, eligibility, coordinators, team, archive).
 */
function generateReply(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return {
      text: 'Ask me about any EFEX 2027 event — registration, guidelines, dates, times, fees, prizes, or coordinator contacts.',
    };
  }

  const wantsGuidelines = /(guideline|rule|instruction|how to play|format|setting|duration|submit|submission|deadline)/.test(q);
  const wantsReg = /(register|registration|apply|form|airtable|link|join|sign.?up|enter)/.test(q);
  const wantsCoord = /(coordinator|contact|phone|number|call|whatsapp|who manages|incharge|in charge)/.test(q);
  const wantsFee = /(fee|cost|price|entry|amount|pay|charge|rupee|₹)/.test(q);
  const wantsPrize = /(prize|win|winning|cash|reward|pool|first|second)/.test(q);
  const wantsTime = /(date|time|when|schedule|day|timing|clock|morning|evening)/.test(q);
  const wantsElig = /(eligib|team size|solo|duo|who can|member|college|ug|pg)/.test(q);

  const matched = findMatchingEvents(q);

  // Specific event matched
  if (matched.length === 1 && !/all\s*8|all\s*eight/.test(q)) {
    const ev = matched[0];
    const reg = getRegistrationState(ev.registrationUrl, ev.registrationClosed);
    const coords = ev.studentCoordinators || [];

    // Focused guidelines answer
    if (wantsGuidelines && !wantsReg && !wantsCoord && !wantsFee && !wantsPrize && !wantsTime) {
      const rules = (ev.guidelines || []).map((r, i) => `${i + 1}. ${r}`).join('\n');
      return {
        text: `${ev.name} — Complete Guidelines:\n${rules || 'Guidelines pending confirmation.'}`,
        event: ev,
        coordinators: coords,
        registration: reg,
      };
    }

    // Focused registration answer
    if (wantsReg && !wantsGuidelines) {
      return {
        text: reg.available
          ? `${ev.name} Registration:\nOfficial registration is open. Use the "Apply Now" button below to open the registration form.\n• Entry Fee: ${ev.entryFee || 'Pending'}\n• Date & Time: ${formatDateTime(ev)}`
          : `${ev.name} Registration:\nStatus: Registration Link Pending (the Airtable registration link for ${ev.name} has not been published yet).\n• Entry Fee: ${ev.entryFee || 'Pending'}\n• Date & Time: ${formatDateTime(ev)}`,
        event: ev,
        coordinators: coords,
        registration: reg,
      };
    }

    // Focused coordinator answer
    if (wantsCoord && !wantsGuidelines && !wantsReg) {
      const cText =
        coords.length > 0
          ? coords.map((c) => `• ${c.name}: ${c.phone}`).join('\n')
          : 'Coordinator details are pending confirmation.';
      return {
        text: `${ev.name} — Student Coordinator${coords.length > 1 ? 's' : ''}:\n${cText}`,
        event: ev,
        coordinators: coords,
        registration: reg,
      };
    }

    // Focused fee / prize / date / eligibility summary + guidelines if requested
    const lines = [
      `${ev.name} (${ev.tableLabel})`,
      `• Date & Time: ${formatDateTime(ev)}`,
      ...(ev.submissionDeadline ? [`• File Submission Deadline: ${ev.submissionDeadline}`] : []),
      `• Entry Fee: ${ev.entryFee || 'Pending'}`,
      `• Prizes: ${formatPrizeSummary(ev)}`,
      `• Eligibility: ${ev.eligibility || 'Pending'}`,
      ...(ev.highlightNote ? [`• Important: ${ev.highlightNote}`] : []),
      `• Registration: ${reg.available ? 'Open — tap Apply Now below' : reg.label}`,
    ];

    if (wantsGuidelines && ev.guidelines?.length) {
      lines.push('', 'Guidelines:');
      ev.guidelines.forEach((r, i) => lines.push(`${i + 1}. ${r}`));
    }

    return {
      text: lines.join('\n'),
      event: ev,
      coordinators: coords,
      registration: reg,
    };
  }

  // Both presentations matched
  if (matched.length > 1 && /presentation/.test(q)) {
    const summary = matched
      .map(
        (ev) =>
          `${ev.number}. ${ev.name}\n• Date & Time: ${formatDateTime(ev)}\n• Submit File By: ${ev.submissionDeadline}\n• Fee: ${ev.entryFee} | Prize: ${formatPrizeSummary(ev)}\n• Registration: ${getRegistrationState(ev.registrationUrl, ev.registrationClosed).label}`
      )
      .join('\n\n');
    return {
      text: `Both presentations have separate registration forms and deadlines:\n\n${summary}`,
    };
  }

  // General Guidelines overview
  if (/^guidelines?$|^rules?$/.test(q) || (wantsGuidelines && matched.length === 0)) {
    const list = EVENTS.map((e) => `${e.number}. ${e.name}`).join('\n');
    return {
      text: `Which event’s guidelines would you like to view?\n${list}\n\nType e.g. "E-Football guidelines" or "Auction rules".`,
    };
  }

  // General Registration status for all 8 events
  if (wantsReg) {
    const lines = EVENTS.map((e) => {
      const reg = getRegistrationState(e.registrationUrl, e.registrationClosed);
      return `${e.number}. ${e.name}: ${reg.available ? 'Open (Apply Now)' : reg.label}`;
    }).join('\n');
    return {
      text: `EFEX 2027 Registration Status (all 8 events have separate Airtable forms):\n${lines}`,
    };
  }

  // All 8 events list
  if (/all\s*8|all\s*eight|events?\s*list|^events?$|what events|list/.test(q)) {
    const list = EVENTS.map((e) => `${e.number}. ${e.name} — ${formatDateTime(e)}`).join('\n');
    return {
      text: `EFEX 2027 — All 8 Events:\n${list}\n\nAsk about any event for full guidelines, prizes, coordinator contact, and registration.`,
    };
  }

  // Schedule
  if (wantsTime) {
    const list = EVENTS.map((e) => {
      const base = `${e.number}. ${e.name}: ${formatDateTime(e)}`;
      return e.submissionDeadline ? `${base}\n   ↳ Submit file by ${e.submissionDeadline}` : base;
    }).join('\n');
    return { text: `EFEX 2027 Schedule:\n${list}` };
  }

  // Entry fees
  if (wantsFee) {
    const list = EVENTS.map((e) => `${e.number}. ${e.name}: ${e.entryFee || 'Pending'}`).join('\n');
    return { text: `EFEX 2027 Entry Fees:\n${list}` };
  }

  // Prizes
  if (wantsPrize) {
    const list = EVENTS.map((e) => `${e.number}. ${e.name}: ${formatPrizeSummary(e)}`).join('\n');
    return { text: `EFEX 2027 Prizes:\n${list}` };
  }

  // Eligibility overview
  if (wantsElig) {
    const list = EVENTS.map((e) => `${e.number}. ${e.name}: ${e.eligibility || 'Pending'}`).join('\n');
    return { text: `EFEX 2027 Eligibility:\n${list}` };
  }

  // Coordinators / Know the Team
  if (wantsCoord || /team/.test(q)) {
    const others = TEAM_CATEGORIES.find((c) => c.id === 'other-coordinators')?.members || [];
    const list = others.map((m) => `• ${m.name} (${m.role}): ${m.phone}`).join('\n');
    return {
      text: `EFEX 2027 Verified Coordinators:\n${list}\n\nMain Coordinator & Registration Coordinator details are pending confirmation.`,
    };
  }

  // Institution / About EFEX
  if (/college|where|devagiri|department|organizer|organiser|about|efex|venue/.test(q)) {
    return {
      text: `${FEST_INFO.name} is organised by the ${FEST_INFO.department}, ${FEST_INFO.institution}.\nIt features 8 individual events across gaming, strategy, mystery, quiz, and presentations.\nEvent venue details are pending confirmation.`,
    };
  }

  // Previous Editions
  if (/previous|past|archive|2026|2025/.test(q)) {
    return {
      text: 'Official archive links for Previous Editions (EFEX 2026 & EFEX 2025) are currently pending publication.',
    };
  }

  // Greetings
  if (/^(hi|hello|hey|yo|good\s*(morning|afternoon|evening)|help)\b/.test(q)) {
    return {
      text: 'Welcome! I only assist with EFEX 2027 website information — events, registration links, guidelines, dates, times, fees, prizes, and coordinator contacts.',
    };
  }

  // Strict website-only refusal for anything outside EFEX 2027
  return {
    text: 'I can only answer questions about EFEX 2027 on this website — event details, registration status, guidelines, dates, times, entry fees, prizes, and coordinator contacts.\n\nTry asking about an event (e.g., "E-Football rules", "Auction registration", "Crorepathy date") or tap a chip below.',
  };
}

export function CasinoAssistant({ open, setOpen, anchor, onSelectEvent }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Welcome to EFEX 2027! I only answer questions about this website — registration, guidelines, dates, times, fees, prizes, and coordinator contacts.',
    },
  ]);

  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
    const onKey = (e) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const handleSend = (textOverride) => {
    const query = (textOverride ?? input).trim();
    if (!query) return;
    const reply = generateReply(query);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: query },
      { role: 'bot', ...reply },
    ]);
    setInput('');
  };

  const hasAnchor = Boolean(anchor && !open);
  const buttonStyle = hasAnchor
    ? {
        left: `${anchor.x}px`,
        top: `${anchor.y}px`,
        transform: 'translate(-50%, -50%)',
      }
    : undefined;

  return (
    <>
      {/* Interactive Chat Popover */}
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="EFEX 2027 AI Assistant"
          data-lenis-prevent
          className="animate-modal-in fixed bottom-24 right-3 sm:right-5 z-50 w-[calc(100vw-1.5rem)] sm:w-[388px] max-h-[72vh] supports-[height:100dvh]:max-h-[72dvh] rounded-2xl bg-[#110c0e]/97 backdrop-blur-xl border border-[#d4af6a]/55 shadow-[0_24px_64px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#2e0f14] via-[#1a0b0e] to-[#111312] px-4 py-3 border-b border-[#d4af6a]/35">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/casino-ai-agent.png"
                alt=""
                className="w-9 h-9 object-contain shrink-0"
              />
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[#f8f1e4] truncate">
                  EFEX 2027 AI Assist
                </p>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#ebd096]">
                  Official Event &amp; Registration Guide
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI assistant"
              className="w-8 h-8 rounded-full border border-[#d4af6a]/35 bg-black/40 hover:bg-[#d4af6a] hover:text-[#0a0d0b] flex items-center justify-center text-[#f5ede0] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-3 text-xs leading-relaxed"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#5a1820] text-[#f8f1e4] border border-[#d4af6a]/35 rounded-br-sm'
                      : 'bg-[#1c1617] text-[#f0e6d2] border border-[#d4af6a]/22 rounded-bl-sm'
                  }`}
                >
                  {msg.text}

                  {/* Direct action links inside bot replies */}
                  {msg.event && (
                    <div className="mt-2.5 pt-2 border-t border-[#d4af6a]/18 flex flex-wrap gap-1.5">
                      {msg.registration?.available ? (
                        <a
                          href={msg.registration.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-[#d4af6a] hover:bg-[#ebd096] text-[#0a0d0b] px-3 py-1 text-[10px] font-bold transition-colors"
                        >
                          <span>Apply Now</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.06] border border-[#d4af6a]/25 text-[#d9ceb8]/75 px-2.5 py-1 text-[10px] font-medium">
                          <Clock className="w-2.5 h-2.5 text-[#d4af6a]" />
                          <span>Registration Link Pending</span>
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          onSelectEvent(msg.event);
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-[#1a241f] hover:bg-[#27362f] border border-[#d4af6a]/35 text-[#ebd096] px-3 py-1 text-[10px] font-semibold transition-colors"
                      >
                        <span>Full Details</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>

                      {msg.coordinators?.slice(0, 2).map((c) => {
                        const callHref = c.verified ? buildCallUrl(c.phone) : null;
                        const waHref = c.verified ? buildWhatsAppUrl(c.phone) : null;
                        return (
                          <div key={c.name} className="inline-flex items-center gap-1">
                            {callHref && (
                              <a
                                href={callHref}
                                className="inline-flex items-center gap-1 rounded-full bg-[#1a241f] border border-[#d4af6a]/30 text-[#f5ede0] px-2.5 py-1 text-[10px] font-semibold"
                              >
                                <Phone className="w-2.5 h-2.5 text-[#ebd096]" />
                                <span>{c.name.split(' ')[0]}</span>
                              </a>
                            )}
                            {waHref && (
                              <a
                                href={waHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`WhatsApp ${c.name}`}
                                className="inline-flex items-center justify-center rounded-full bg-[#5a1820] border border-[#d4af6a]/30 text-[#ebd096] w-6 h-6"
                              >
                                <MessageCircle className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick-tap chips */}
          <div className="px-3.5 py-2 border-t border-[#d4af6a]/15 flex gap-1.5 overflow-x-auto no-scrollbar">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleSend(chip)}
                className="shrink-0 rounded-full border border-[#d4af6a]/30 bg-[#1c1315] hover:bg-[#d4af6a] hover:text-[#0a0d0b] px-2.5 py-1 text-[10px] font-medium text-[#ebd096] transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-[#0c090a] border-t border-[#d4af6a]/25 flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about registration, rules, dates..."
              className="flex-1 min-w-0 rounded-full bg-[#1a1415] border border-[#d4af6a]/30 focus:border-[#ebd096] px-4 py-2 text-xs text-[#f5ede0] placeholder:text-[#d9ceb8]/45 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="shrink-0 w-9 h-9 rounded-full bg-[#d4af6a] hover:bg-[#ebd096] text-[#0a0d0b] flex items-center justify-center transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Casino AI Mascot Button (sits right over the bottom-right corner mark in walkthrough) */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close EFEX 2027 AI Assist' : 'Open EFEX 2027 AI Assist'}
        style={buttonStyle}
        className={`group fixed z-40 rounded-full cursor-pointer touch-manipulation transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096] ${
          hasAnchor
            ? 'w-[96px] h-[96px] sm:w-[116px] sm:h-[116px]'
            : 'bottom-4 right-4 sm:bottom-5 sm:right-5 w-[64px] h-[64px] sm:w-[78px] sm:h-[78px]'
        }`}
      >
        {/* Solid dark-gold pedestal backing completely masks any corner mark underneath */}
        <span
          className="pointer-events-none absolute inset-1 rounded-full transition-transform duration-300 group-hover:scale-105"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(28,18,16,0.98) 0%, rgba(12,10,11,0.96) 66%, rgba(8,10,9,0.0) 100%)',
            boxShadow: '0 0 28px rgba(212,175,106,0.34)',
          }}
        />
        <span className="pointer-events-none absolute inset-2 rounded-full border border-[#d4af6a]/45 group-hover:border-[#ebd096]/85 transition-colors" />

        <img
          src="/casino-ai-agent.png"
          alt="EFEX 2027 AI Assist"
          draggable="false"
          className="relative w-full h-full object-contain p-1 animate-mascot-float drop-shadow-[0_6px_16px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:scale-110"
        />

        {!open && (
          <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0e0a0b]/92 border border-[#d4af6a]/50 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#ebd096] shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
            AI Assist
          </span>
        )}
      </button>
    </>
  );
}
