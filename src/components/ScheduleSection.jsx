import { Calendar, MapPin, ArrowUpRight } from 'lucide-react';
import { EVENTS, getDisplayTitle } from '../data/efexData';
import { EventIcon } from './EventIcon';

export function ScheduleSection({ onSelectEvent }) {
  return (
    <section
      id="schedule"
      className="relative bg-[#090d0b] border-t border-[#d4af6a]/16 py-20 sm:py-28 px-5 sm:px-10 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#d4af6a] mb-3">
              Timings &amp; Venues
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.02em] text-[#f5eedf]">
              The <span className="italic gold-text-gradient pr-1">schedule.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#d9ceb8]/70 max-w-sm leading-relaxed">
            Official timings and venue assignments will populate here as soon as they are confirmed by the organisers.
          </p>
        </div>

        <div className="rounded-2xl border border-[#d4af6a]/22 bg-[#0f1512] overflow-hidden divide-y divide-[#d4af6a]/14">
          {EVENTS.map((ev) => (
            <button
              key={ev.id}
              type="button"
              onClick={() => onSelectEvent(ev)}
              className="group w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 px-5 sm:px-7 py-4 sm:py-5 text-left hover:bg-[#d4af6a]/[0.06] transition-colors"
            >
              {/* Time + Number */}
              <div className="flex items-center gap-3 sm:w-56 shrink-0 text-xs sm:text-sm text-[#d9ceb8]/80">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-[#d4af6a]/30 text-[11px] font-semibold text-[#ebd096]">
                  {ev.number}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#d4af6a]/80" />
                  <span>{ev.schedule || 'TBD'}</span>
                </span>
              </div>

              {/* Event title */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className="hidden md:inline-flex text-[#ebd096]/90">
                  <EventIcon iconKey={ev.iconKey} className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-lg sm:text-xl font-semibold text-[#f5eedf] group-hover:text-[#ebd096] transition-colors truncate">
                    {getDisplayTitle(ev)}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#d9ceb8]/60">
                    Stop {ev.stop} &nbsp;·&nbsp; {ev.identifier}
                  </p>
                </div>
              </div>

              {/* Venue + Arrow */}
              <div className="flex items-center justify-between sm:justify-end gap-4 sm:w-56 shrink-0 text-xs sm:text-sm text-[#d9ceb8]/75">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#d4af6a]/80" />
                  <span>{ev.venue || 'TBD'}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#d4af6a] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
