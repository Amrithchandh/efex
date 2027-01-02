import { useEffect, useRef } from 'react';
import { X, Phone, MessageCircle, Users } from 'lucide-react';
import { buildCallUrl, buildWhatsAppUrl, getDisplayTitle } from '../data/efexData';
import { EventIcon } from './EventIcon';

export function CoordinatorModal({ event, onClose }) {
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

  const title = getDisplayTitle(event);
  const coordinators = event.studentCoordinators || [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="coordinator-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-md max-h-[90vh] supports-[height:100dvh]:max-h-[90dvh] overflow-y-auto overscroll-contain rounded-2xl bg-[#f5ede0] text-[#111512] border border-[#d4af6a]/70 shadow-2xl"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        {/* Burgundy & gold casino header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-gradient-to-r from-[#2e0f14] via-[#1b0b0e] to-[#121614] text-[#f5ede0] px-6 py-5 border-b border-[#d4af6a]/45 rounded-t-2xl">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="shrink-0 w-10 h-10 rounded-xl bg-[#d4af6a]/15 border border-[#d4af6a]/40 flex items-center justify-center text-[#ebd096]">
              <EventIcon iconKey={event.iconKey} className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#ebd096] font-medium">
                {event.tableLabel} · Coordinator{coordinators.length > 1 ? 's' : ''}
              </p>
              <h2
                id="coordinator-modal-title"
                className="font-display text-xl sm:text-2xl font-bold leading-tight truncate"
              >
                {title}
              </h2>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close coordinator details"
            className="shrink-0 w-9 h-9 rounded-full border border-[#d4af6a]/40 bg-black/40 hover:bg-[#d4af6a] hover:text-[#0a0d0b] flex items-center justify-center text-[#f5ede0] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {coordinators.length > 0 ? (
            coordinators.map((coord) => {
              const callHref = coord.verified ? buildCallUrl(coord.phone) : null;
              const waHref = coord.verified ? buildWhatsAppUrl(coord.phone) : null;
              return (
                <div
                  key={`${coord.name}-${coord.phone}`}
                  className="rounded-xl bg-white/75 border border-[#5a1820]/18 p-4 space-y-3 shadow-sm"
                >
                  <div>
                    <p className="font-display text-lg font-bold text-[#141715]">
                      {coord.name}
                    </p>
                    <p className="text-xs text-[#4a393a]">
                      {coord.role || 'Student Coordinator'}
                      {coord.phone ? ` · ${coord.phone}` : ''}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {callHref ? (
                      <a
                        href={callHref}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#141a16] hover:bg-[#232f28] text-[#f5ede0] px-3.5 py-2.5 text-xs font-semibold tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#ebd096]" />
                        <span>Call</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-black/10 text-black/45 px-3.5 py-2.5 text-xs font-medium cursor-not-allowed"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Pending</span>
                      </button>
                    )}

                    {waHref ? (
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#5a1820] hover:bg-[#73212c] text-[#f5ede0] px-3.5 py-2.5 text-xs font-semibold tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#ebd096]" />
                        <span>WhatsApp</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-black/10 text-black/45 px-3.5 py-2.5 text-xs font-medium cursor-not-allowed"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Pending</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="rounded-xl bg-white/60 border border-[#5a1820]/15 p-6 text-center space-y-2">
              <div className="mx-auto w-10 h-10 rounded-full bg-[#5a1820]/10 text-[#5a1820] flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <p className="font-display text-lg font-semibold text-[#1b1616]">
                Coordinator Details Pending
              </p>
              <p className="text-xs text-[#4f4343] leading-relaxed">
                Verified contact details for this event will appear here once released by the organisers.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

