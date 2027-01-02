import { ArrowUpRight, Phone, ShieldAlert, Calendar, Ticket, Trophy } from 'lucide-react';
import {
  EVENTS,
  formatDateTime,
  formatPrizeSummary,
  getRegistrationState,
} from '../data/efexData';
import { EventIcon } from './EventIcon';

/**
 * Reusable Event Table Card supporting independent Poster/Details & Coordinator interactions.
 */
function EventTableCard({ event, onSelectEvent, onSelectCoordinator }) {
  const reg = getRegistrationState(event.registrationUrl, event.registrationClosed);
  const coordCount = event.studentCoordinators?.length || 0;

  return (
    <article
      id={`table-${event.number}`}
      className="group deco-border rounded-2xl bg-gradient-to-b from-[#161011] via-[#101412] to-[#0c0e0d] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-[#ebd096]/65 hover:shadow-[0_20px_44px_rgba(0,0,0,0.55)]"
    >
      {/* Interactive Poster / Event Details trigger */}
      <button
        type="button"
        onClick={(e) => onSelectEvent(event, e.currentTarget)}
        aria-label={`Open ${event.name} poster, details, and guidelines`}
        className="relative aspect-[4/3] w-full card-chandelier-glow border-b border-[#d4af6a]/22 flex flex-col items-center justify-center overflow-hidden text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ebd096]"
      >
        {event.poster ? (
          <img
            src={event.poster}
            alt={`${event.name} poster`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <>
            <div className="relative p-4 rounded-2xl border border-[#d4af6a]/30 bg-[#140d0f]/70 shadow-[0_0_32px_rgba(212,175,106,0.16)] text-[#f0d599] transition-all duration-500 group-hover:scale-110 group-hover:border-[#ebd096]/65 group-hover:shadow-[0_0_40px_rgba(212,175,106,0.3)]">
              <EventIcon iconKey={event.iconKey} className="w-10 h-10" />
            </div>
            <span className="mt-3 text-[10px] uppercase tracking-[0.22em] text-[#e3d7be]/75">
              {event.identifier}
            </span>
          </>
        )}

        {/* Table label badge */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0a0d0b]/85 border border-[#d4af6a]/35 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ebd096]">
          {event.tableLabel}
        </span>
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#5a1820]/85 border border-[#d4af6a]/25 text-[10px] uppercase tracking-[0.14em] text-[#f5ede0]">
          {event.category}
        </span>
      </button>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div>
            <h3 className="font-display text-xl font-bold text-[#f5eedf] leading-snug group-hover:text-[#ebd096] transition-colors">
              {event.name}
            </h3>

            {/* No real-money betting highlight strictly on Casino Games */}
            {event.highlightNote && (
              <p className="mt-2 inline-flex items-start gap-1.5 rounded-lg bg-[#5a1820]/35 border border-[#d4af6a]/35 px-2.5 py-1.5 text-[11px] font-medium text-[#f6e4bc] leading-snug">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#ebd096]" />
                <span>No real-money betting involved</span>
              </p>
            )}
          </div>

          <div className="space-y-1.5 text-xs text-[#dfd5c1]/80">
            <p className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 shrink-0 text-[#d4af6a]" />
              <span>{formatDateTime(event)}</span>
            </p>
            <p className="flex items-center gap-2">
              <Ticket className="w-3.5 h-3.5 shrink-0 text-[#d4af6a]" />
              <span>Fee: {event.entryFee || 'Pending'}</span>
            </p>
            <p className="flex items-start gap-2">
              <Trophy className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#d4af6a]" />
              <span>{formatPrizeSummary(event)}</span>
            </p>
          </div>
        </div>

        {/* Dual Table Actions: Event Poster/Details + Coordinator */}
        <div className="pt-3.5 border-t border-[#d4af6a]/18 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={(e) => onSelectEvent(event, e.currentTarget)}
              className="min-w-0 inline-flex items-center justify-center gap-1 rounded-lg bg-[#d4af6a] hover:bg-[#ebd096] text-[#0a0d0b] px-2.5 py-2.5 text-[11px] font-semibold tracking-wide whitespace-nowrap touch-manipulation transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
            >
              <span>Details</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </button>

            <button
              type="button"
              onClick={(e) => onSelectCoordinator(event, e.currentTarget)}
              className="min-w-0 inline-flex items-center justify-center gap-1 rounded-lg bg-[#5a1820]/75 hover:bg-[#73212c] border border-[#d4af6a]/30 text-[#f5ede0] px-2.5 py-2.5 text-[11px] font-semibold tracking-wide whitespace-nowrap touch-manipulation transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
            >
              <Phone className="w-3 h-3 shrink-0 text-[#ebd096]" />
              <span>{coordCount > 1 ? 'Contacts' : 'Contact'}</span>
            </button>
          </div>

          <div className="text-[10px] text-center uppercase tracking-[0.16em] text-[#d9ceb8]/60 pt-0.5">
            {reg.available ? (
              <span className="text-[#ebd096]">Registration Open</span>
            ) : (
              <span>{reg.label}</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function EventsSection({ onSelectEvent, onSelectCoordinator }) {
  return (
    <section
      id="events"
      className="relative bg-[#0c0d0c] border-t border-[#d4af6a]/20 py-20 sm:py-28 px-5 sm:px-10 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#d4af6a] mb-3">
              The Main Hall &nbsp;·&nbsp; Eight Tables
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.02em] text-[#f5eedf] leading-[1.02]">
              ALL EIGHT <span className="italic gold-text-gradient pr-1">TABLES.</span>
            </h2>
          </div>

          {/* Keyboard-accessible quick jump strip */}
          <nav
            aria-label="Event tables quick list"
            className="flex flex-wrap gap-1.5 max-w-xl lg:justify-end"
          >
            {EVENTS.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={(e) => onSelectEvent(ev, e.currentTarget)}
                className="px-2.5 py-1 rounded-full border border-[#d4af6a]/25 bg-[#150f10]/80 hover:border-[#ebd096]/65 hover:text-[#ebd096] text-[10px] font-medium text-[#d9ceb8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
              >
                {ev.number} · {ev.name}
              </button>
            ))}
          </nav>
        </div>

        {/* 8-table responsive grid: 1 phone, 2 tablet, 3 compact laptop, 4 wide desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {EVENTS.map((ev) => (
            <EventTableCard
              key={ev.id}
              event={ev}
              onSelectEvent={onSelectEvent}
              onSelectCoordinator={onSelectCoordinator}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
