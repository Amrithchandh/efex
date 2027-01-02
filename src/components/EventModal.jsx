import { useEffect, useRef } from 'react';
import {
  X,
  ArrowUpRight,
  Calendar,
  FileText,
  ListChecks,
  Users,
  Ticket,
  Trophy,
  Clock,
  Phone,
  MessageCircle,
  ShieldAlert,
} from 'lucide-react';
import {
  buildCallUrl,
  buildWhatsAppUrl,
  formatDateTime,
  getRegistrationState,
} from '../data/efexData';
import { EventIcon } from './EventIcon';

export function EventModal({ event, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!event) return;
    closeBtnRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [event, onClose]);

  if (!event) return null;

  const reg = getRegistrationState(event.registrationUrl, event.registrationClosed);
  const coordinators = event.studentCoordinators || [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-3xl max-h-[90vh] supports-[height:100dvh]:max-h-[90dvh] overflow-y-auto overscroll-contain rounded-2xl bg-[#f5ede0] text-[#111512] shadow-2xl border border-[#d4af6a]/70"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        {/* High-contrast burgundy & gold header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-gradient-to-r from-[#2e0f14] via-[#1b0b0e] to-[#121614] text-[#f5ede0] px-5 sm:px-6 py-4 sm:py-5 border-b border-[#d4af6a]/45">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="shrink-0 w-11 h-11 rounded-xl bg-[#d4af6a]/15 border border-[#d4af6a]/45 flex items-center justify-center text-[#ebd096]">
              <EventIcon iconKey={event.iconKey} className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#ebd096] font-medium mb-1">
                <span>{event.tableLabel}</span>
                <span className="opacity-50">•</span>
                <span>{event.category}</span>
                <span className="opacity-50">•</span>
                <span>{event.identifier}</span>
              </div>
              <h2
                id="event-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold leading-tight text-[#f8f1e4]"
              >
                {event.name}
              </h2>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close event panel and return to table"
            className="shrink-0 w-9 h-9 rounded-full border border-[#d4af6a]/40 bg-black/45 hover:bg-[#d4af6a] hover:text-[#0a0d0b] flex items-center justify-center text-[#f5ede0] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* High-contrast body */}
        <div className="p-5 sm:p-7 space-y-6">
          {/* No real-money betting prominent callout for Casino Games */}
          {event.highlightNote && (
            <div className="rounded-xl bg-[#5a1820] text-[#f8f1e4] border border-[#d4af6a]/55 px-4 py-3.5 flex items-start gap-3 shadow-sm">
              <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-[#ebd096]" />
              <p className="text-sm font-medium leading-snug">{event.highlightNote}</p>
            </div>
          )}

          {/* Poster + Core Info */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
            <div className="sm:col-span-5 rounded-xl overflow-hidden border border-[#5a1820]/20 bg-[#140d0f] aspect-[4/3] sm:aspect-[4/5] max-h-60 sm:max-h-none w-full max-w-[260px] sm:max-w-none mx-auto flex flex-col items-center justify-center text-center p-5">
              {event.poster ? (
                <img
                  src={event.poster}
                  alt={`${event.name} poster`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full rounded-lg border border-[#d4af6a]/30 flex flex-col items-center justify-center gap-3 p-4 text-[#ebd096]">
                  <EventIcon iconKey={event.iconKey} className="w-12 h-12 opacity-90" />
                  <span className="font-display text-3xl font-bold tracking-wider text-[#f5ede0]">
                    {event.number}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#d9ceb8]/75">
                    Poster pending
                  </span>
                </div>
              )}
            </div>

            <div className="sm:col-span-7 flex flex-col justify-between gap-4">
              {event.details && (
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5a1820]">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Overview</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#221d1d]">{event.details}</p>
                </div>
              )}

              <div className="space-y-2.5 text-sm">
                <div className="flex items-start justify-between gap-3 rounded-lg bg-[#e8dcc7] px-3.5 py-2.5">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#3f1319] shrink-0">
                    <Calendar className="w-4 h-4" /> Date &amp; Time
                  </span>
                  <span className="text-[#1a1817] text-right font-medium">
                    {formatDateTime(event)}
                  </span>
                </div>

                {event.submissionDeadline && (
                  <div className="flex items-start justify-between gap-3 rounded-lg bg-[#5a1820]/12 border border-[#5a1820]/20 px-3.5 py-2.5">
                    <span className="inline-flex items-center gap-2 font-semibold text-[#5a1820] shrink-0">
                      <Clock className="w-4 h-4" /> File Submission
                    </span>
                    <span className="text-[#2e0f14] text-right font-semibold">
                      By {event.submissionDeadline}
                    </span>
                  </div>
                )}

                <div className="flex items-start justify-between gap-3 rounded-lg bg-[#e8dcc7] px-3.5 py-2.5">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#3f1319] shrink-0">
                    <Ticket className="w-4 h-4" /> Entry Fee
                  </span>
                  <span className="text-[#1a1817] text-right font-medium">
                    {event.entryFee || 'Pending'}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3 rounded-lg bg-[#e8dcc7] px-3.5 py-2.5">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#3f1319] shrink-0">
                    <Trophy className="w-4 h-4" /> Prizes
                  </span>
                  <div className="text-right text-[#1a1817] font-medium">
                    {event.prizes && event.prizes.length > 0 ? (
                      event.prizes.map((p) => (
                        <div key={p.label}>
                          {p.label}: <span className="font-bold">{p.amount}</span>
                        </div>
                      ))
                    ) : (
                      <span>Pending</span>
                    )}
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3 rounded-lg bg-[#e8dcc7] px-3.5 py-2.5">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#3f1319] shrink-0">
                    <Users className="w-4 h-4" /> Eligibility
                  </span>
                  <span className="text-[#1a1817] text-right">
                    {event.eligibility || 'Pending'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Complete Event Guidelines */}
          <div className="rounded-xl bg-white/75 border border-[#5a1820]/18 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5a1820] mb-3">
              <ListChecks className="w-4 h-4" />
              <span>Event Guidelines</span>
            </div>
            {event.guidelines && event.guidelines.length > 0 ? (
              <ol className="space-y-2 text-sm text-[#1e1a1a] list-decimal list-inside leading-relaxed">
                {event.guidelines.map((rule, idx) => (
                  <li key={idx}>{rule}</li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-[#4a4040]">Guidelines pending confirmation.</p>
            )}
          </div>

          {/* Apply Now button strictly BELOW the final guideline */}
          <div className="rounded-xl bg-[#140d0f] text-[#f5ede0] border border-[#d4af6a]/45 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#ebd096] font-semibold">
                Event Registration
              </p>
              <p className="text-xs text-[#d9ceb8]/80 mt-0.5">
                {reg.available
                  ? `Official registration form for ${event.name}.`
                  : `The official Airtable registration link for ${event.name} will be enabled once released.`}
              </p>
            </div>

            {reg.available ? (
              <a
                href={reg.href}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#d4af6a] hover:bg-[#ebd096] text-[#0a0d0b] px-6 py-3 text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
              >
                <span>{reg.label}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-white/[0.08] border border-[#d4af6a]/30 text-[#e3d7be]/75 px-5 py-3 text-xs sm:text-sm font-semibold cursor-not-allowed"
              >
                <Clock className="w-4 h-4 text-[#d4af6a]" />
                <span>{reg.label}</span>
              </button>
            )}
          </div>

          {/* Student Coordinators with separate Call & WhatsApp buttons */}
          <div className="space-y-2.5 pt-2 border-t border-[#5a1820]/15">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5a1820]">
              Student Coordinator{coordinators.length > 1 ? 's' : ''}
            </p>
            {coordinators.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {coordinators.map((coord) => {
                  const callHref = coord.verified ? buildCallUrl(coord.phone) : null;
                  const waHref = coord.verified ? buildWhatsAppUrl(coord.phone) : null;
                  return (
                    <div
                      key={`${coord.name}-${coord.phone}`}
                      className="rounded-xl bg-white/75 border border-[#5a1820]/16 p-3.5 space-y-2.5"
                    >
                      <div>
                        <p className="font-display text-base font-bold text-[#141715]">
                          {coord.name}
                        </p>
                        <p className="text-xs text-[#4a3b3b]">{coord.phone}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {callHref && (
                          <a
                            href={callHref}
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#141a16] hover:bg-[#232f28] text-[#f5ede0] px-3 py-2 text-xs font-semibold transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5 text-[#ebd096]" />
                            <span>Call</span>
                          </a>
                        )}
                        {waHref && (
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#5a1820] hover:bg-[#73212c] text-[#f5ede0] px-3 py-2 text-xs font-semibold transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5 text-[#ebd096]" />
                            <span>WhatsApp</span>
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-[#4e4343]">Coordinator details pending.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
