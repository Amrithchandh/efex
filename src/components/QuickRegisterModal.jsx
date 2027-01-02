import { useEffect, useRef } from 'react';
import { X, ArrowUpRight, Clock } from 'lucide-react';
import { EVENTS, getDisplayTitle, getRegistrationState } from '../data/efexData';
import { EventIcon } from './EventIcon';

/**
 * Quick Register modal — reads the exact same registrationUrl per event
 * as each individual Event Information Panel.
 * Displays "Registration Link Pending" (disabled) when Airtable URL is missing.
 */
export function QuickRegisterModal({ open, onClose, onSelectEvent }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-register-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-2xl max-h-[88vh] supports-[height:100dvh]:max-h-[88dvh] overflow-y-auto overscroll-contain rounded-2xl bg-[#140d0f] text-[#f5ede0] border border-[#d4af6a]/45 shadow-2xl"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-[#0f0a0b] px-6 py-5 border-b border-[#d4af6a]/25">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#d4af6a] mb-1">
              EFEX 2027 · Event Registration
            </p>
            <h2 id="quick-register-title" className="font-display text-2xl sm:text-3xl font-bold">
              Quick <span className="italic gold-text-gradient pr-1">Register.</span>
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close Quick Register"
            className="w-9 h-9 rounded-full border border-[#d4af6a]/35 hover:bg-[#d4af6a] hover:text-[#0a0d0b] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6 divide-y divide-[#d4af6a]/15">
          {EVENTS.map((ev) => {
            const reg = getRegistrationState(ev.registrationUrl, ev.registrationClosed);
            const title = getDisplayTitle(ev);
            return (
              <div
                key={ev.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectEvent(ev);
                  }}
                  className="group flex items-center gap-3.5 text-left min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096] rounded-lg"
                >
                  <span className="shrink-0 w-10 h-10 rounded-lg bg-[#d4af6a]/12 border border-[#d4af6a]/30 flex items-center justify-center text-[#ebd096]">
                    <EventIcon iconKey={ev.iconKey} className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#d4af6a]/85">
                      {ev.tableLabel} · {ev.category}
                    </span>
                    <span className="block text-sm sm:text-base font-medium text-[#f2eadb] group-hover:text-[#ebd096] transition-colors truncate">
                      {title}
                    </span>
                  </div>
                </button>

                {reg.available ? (
                  <a
                    href={reg.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full bg-[#d4af6a] hover:bg-[#ebd096] text-[#0a0d0b] px-4 py-1.5 text-xs font-semibold transition-colors"
                  >
                    <span>{reg.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="shrink-0 self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-[#d4af6a]/25 text-[#e3d7be]/70 px-3.5 py-1.5 text-[11px] font-medium cursor-not-allowed"
                  >
                    <Clock className="w-3 h-3 text-[#d4af6a]/80" />
                    <span>{reg.label}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
