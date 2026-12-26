import { useEffect } from 'react';
import {
  X,
  ArrowUpRight,
  Calendar,
  MapPin,
  FileText,
  ListChecks,
  Users,
  Ticket,
  Clock,
} from 'lucide-react';
import { getDisplayTitle, getRegistrationState } from '../data/efexData';
import { EventIcon } from './EventIcon';

export function EventModal({ event, onClose }) {
  useEffect(() => {
    if (!event) return;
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

  const reg = getRegistrationState(event.registrationUrl);
  const title = getDisplayTitle(event);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#f2eadb] text-[#111714] shadow-2xl border border-[#d4af6a]/60"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top emerald & gold Art Deco header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-[#102019] text-[#f2eadb] px-6 py-5 border-b border-[#d4af6a]/35">
          <div className="flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 rounded-xl bg-[#d4af6a]/14 border border-[#d4af6a]/40 flex items-center justify-center text-[#ebd096]">
              <EventIcon iconKey={event.iconKey} className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#d4af6a] font-medium mb-1">
                <span>Event {event.number}</span>
                <span className="opacity-50">•</span>
                <span>Stop {event.stop}</span>
                <span className="opacity-50">•</span>
                <span>{event.identifier}</span>
              </div>
              <h2
                id="event-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold leading-tight text-[#f8f1e4]"
              >
                {title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close event file"
            className="shrink-0 w-9 h-9 rounded-full border border-[#d4af6a]/35 bg-[#0a0d0b]/50 hover:bg-[#d4af6a] hover:text-[#0a0d0b] flex items-center justify-center text-[#f2eadb] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 space-y-6">
          {/* Poster + Overview row */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
            <div className="sm:col-span-5 rounded-xl overflow-hidden border border-[#102019]/15 bg-[#102019] aspect-[4/5] flex flex-col items-center justify-center text-center p-5">
              {event.poster ? (
                <img
                  src={event.poster}
                  alt={`${title} poster`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full rounded-lg border border-[#d4af6a]/30 flex flex-col items-center justify-center gap-3 p-4 text-[#d4af6a]">
                  <EventIcon iconKey={event.iconKey} className="w-12 h-12 opacity-90" />
                  <span className="font-display text-3xl font-bold tracking-wider text-[#f2eadb]">
                    {event.number}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#d9ceb8]/75">
                    Poster pending
                  </span>
                </div>
              )}
            </div>

            <div className="sm:col-span-7 flex flex-col justify-between gap-4">
              {/* 1 & 2: Event details */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1a3328]">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Event Details</span>
                </div>
                <p className="text-sm leading-relaxed text-[#2a332e]">
                  {event.details ||
                    'Official event description will be updated once confirmed by the EFEX ’27 organisers.'}
                </p>
              </div>

              {/* 4 & 5: Schedule & Venue */}
              <div className="grid grid-cols-1 gap-2.5 pt-2 border-t border-[#102019]/12">
                <div className="flex items-center justify-between gap-3 rounded-lg bg-[#e8decb]/75 px-3.5 py-2.5 text-sm">
                  <span className="inline-flex items-center gap-2 font-medium text-[#1a3328]">
                    <Calendar className="w-4 h-4" /> Schedule
                  </span>
                  <span className="text-[#3f4a44] text-right">
                    {event.schedule || 'To be announced'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-lg bg-[#e8decb]/75 px-3.5 py-2.5 text-sm">
                  <span className="inline-flex items-center gap-2 font-medium text-[#1a3328]">
                    <MapPin className="w-4 h-4" /> Venue
                  </span>
                  <span className="text-[#3f4a44] text-right">
                    {event.venue || 'To be announced'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-lg bg-[#e8decb]/75 px-3.5 py-2.5 text-sm">
                  <span className="inline-flex items-center gap-2 font-medium text-[#1a3328]">
                    <Users className="w-4 h-4" /> Team Size / Eligibility
                  </span>
                  <span className="text-[#3f4a44] text-right">
                    {event.teamSize || event.eligibility
                      ? [event.teamSize, event.eligibility].filter(Boolean).join(' · ')
                      : 'TBD'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-lg bg-[#e8decb]/75 px-3.5 py-2.5 text-sm">
                  <span className="inline-flex items-center gap-2 font-medium text-[#1a3328]">
                    <Ticket className="w-4 h-4" /> Registration Fee
                  </span>
                  <span className="text-[#3f4a44] text-right">
                    {event.fee || 'TBD'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 3: Guidelines */}
          <div className="rounded-xl bg-[#e8decb]/60 border border-[#102019]/10 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1a3328] mb-2.5">
              <ListChecks className="w-3.5 h-3.5" />
              <span>Guidelines</span>
            </div>
            {event.guidelines && event.guidelines.length > 0 ? (
              <ul className="space-y-1.5 text-sm text-[#2a332e] list-disc list-inside">
                {event.guidelines.map((rule, idx) => (
                  <li key={idx}>{rule}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#4a544e]">
                Official rules and participation guidelines are pending confirmation from the organisers.
              </p>
            )}
          </div>

          {/* Coordinators (Teacher & Student) — populated when provided */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl border border-[#102019]/12 bg-white/40 px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1a3328] mb-1">
                Teacher Coordinator
              </p>
              {event.teacherCoordinators?.length > 0 ? (
                event.teacherCoordinators.map((c, idx) => (
                  <p key={idx} className="text-[#26302a]">
                    {c.name} {c.phone ? `· ${c.phone}` : ''}
                  </p>
                ))
              ) : (
                <p className="text-[#5a635d]">To be updated</p>
              )}
            </div>
            <div className="rounded-xl border border-[#102019]/12 bg-white/40 px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1a3328] mb-1">
                Student Coordinator
              </p>
              {event.studentCoordinators?.length > 0 ? (
                event.studentCoordinators.map((c, idx) => (
                  <p key={idx} className="text-[#26302a]">
                    {c.name} {c.phone ? `· ${c.phone}` : ''}
                  </p>
                ))
              ) : (
                <p className="text-[#5a635d]">To be updated</p>
              )}
            </div>
          </div>

          {/* 6: Registration Info */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#102019]/15">
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1a3328]">
                Registration
              </p>
              <p className="text-xs text-[#4a544e] mt-0.5">
                {reg.available
                  ? 'Direct form link for this event (same link as Quick Register).'
                  : 'Separate registration link for this event will appear here once released.'}
              </p>
            </div>

            {reg.available ? (
              <a
                href={reg.href}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#102019] hover:bg-[#1a3529] text-[#f2eadb] px-6 py-3 text-sm font-medium transition-colors"
              >
                <span>{reg.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#d4af6a]" />
              </a>
            ) : (
              <span className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#102019]/12 border border-[#102019]/20 text-[#3e4842] px-6 py-3 text-sm font-medium cursor-not-allowed">
                <Clock className="w-4 h-4" />
                <span>Coming Soon</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
