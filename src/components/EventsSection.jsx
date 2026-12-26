import { useState } from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { EVENTS, STOPS, getDisplayTitle, getRegistrationState } from '../data/efexData';
import { EventIcon } from './EventIcon';

export function EventsSection({ onSelectEvent }) {
  const [filterStop, setFilterStop] = useState('all');

  const visibleEvents =
    filterStop === 'all' ? EVENTS : EVENTS.filter((e) => e.stop === filterStop);

  return (
    <section
      id="events"
      className="relative bg-[#0c120f] border-t border-[#d4af6a]/18 py-20 sm:py-28 px-5 sm:px-10 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#d4af6a] mb-3">
              The Event Files &nbsp;·&nbsp; 01–05
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.02em] text-[#f5eedf] leading-[1.02]">
              ALL FIVE <span className="italic gold-text-gradient pr-1">EVENTS.</span>
            </h2>
          </div>

          {/* Stop filter pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFilterStop('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide border transition-all ${
                filterStop === 'all'
                  ? 'bg-[#d4af6a] text-[#0a0d0b] border-[#d4af6a]'
                  : 'border-[#d4af6a]/28 text-[#d9ceb8] hover:border-[#d4af6a]/60'
              }`}
            >
              All Stops
            </button>
            {STOPS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setFilterStop(s.number)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide border transition-all ${
                  filterStop === s.number
                    ? 'bg-[#d4af6a] text-[#0a0d0b] border-[#d4af6a]'
                    : 'border-[#d4af6a]/28 text-[#d9ceb8] hover:border-[#d4af6a]/60'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* 5-event grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleEvents.map((ev) => {
            const reg = getRegistrationState(ev.registrationUrl);
            const title = getDisplayTitle(ev);
            return (
              <article
                key={ev.id}
                onClick={() => onSelectEvent(ev)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectEvent(ev);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group deco-border rounded-2xl bg-[#111915] overflow-hidden cursor-pointer flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-[#ebd096]/60 hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
              >
                {/* Poster slot with warm chandelier glow (auto-swaps to real poster later) */}
                <div className="relative aspect-[4/3] card-chandelier-glow border-b border-[#d4af6a]/22 flex flex-col items-center justify-center overflow-hidden">
                  {ev.poster ? (
                    <img
                      src={ev.poster}
                      alt={`${title} poster`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <>
                      <div className="relative p-4 rounded-2xl border border-[#d4af6a]/25 bg-[#0e1913]/55 shadow-[0_0_32px_rgba(212,175,106,0.16)] text-[#f0d599] transition-all duration-500 group-hover:scale-110 group-hover:border-[#ebd096]/55 group-hover:shadow-[0_0_40px_rgba(212,175,106,0.28)]">
                        <EventIcon iconKey={ev.iconKey} className="w-11 h-11" />
                      </div>
                      <span className="mt-3 text-[10px] uppercase tracking-[0.22em] text-[#e3d7be]/70">
                        {ev.identifier}
                      </span>
                    </>
                  )}

                  {/* Corner number badge */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0a0d0b]/78 border border-[#d4af6a]/30 text-[11px] font-semibold tracking-wider text-[#ebd096]">
                    {ev.number}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0a0d0b]/72 border border-[#d4af6a]/20 text-[10px] uppercase tracking-[0.16em] text-[#d9ceb8]">
                    Stop {ev.stop}
                  </span>
                </div>

                {/* Card content */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#d4af6a] mb-1.5">
                      {ev.category}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#f5eedf] leading-snug group-hover:text-[#ebd096] transition-colors">
                      {ev.name}
                    </h3>
                    {ev.subtitle && (
                      <p className="text-xs font-medium text-[#d9ceb8]/80 mt-0.5">
                        {ev.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#d4af6a]/14">
                    <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#f2eadb] group-hover:text-[#ebd096] transition-colors">
                      <span>Open file</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>

                    {reg.available ? (
                      <span className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#d4af6a]">
                        Open
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-[#d9ceb8]/55">
                        <Clock className="w-3 h-3" />
                        <span>Soon</span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
