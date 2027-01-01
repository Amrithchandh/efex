import { Calendar, Ticket, ArrowUpRight, Clock } from 'lucide-react';
import { EVENTS, formatDateTime, formatPrizeSummary } from '../data/efexData';
import { EventIcon } from './EventIcon';

export function ScheduleSection({ onSelectEvent }) {
  return (
    <section
      id="schedule"
      className="relative bg-[#090d0b] border-t border-[#d4af6a]/18 py-20 sm:py-24 px-5 sm:px-10 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#d4af6a] mb-3">
              Event Dates &amp; Fees
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-[#f5eedf]">
              The <span className="italic gold-text-gradient pr-1">schedule.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#d9ceb8]/70 max-w-sm leading-relaxed">
            Select any event row to view complete guidelines, coordinators, and registration status.
          </p>
        </div>

        <div className="rounded-2xl border border-[#d4af6a]/25 bg-[#110e0f] overflow-hidden divide-y divide-[#d4af6a]/15">
          {EVENTS.map((ev) => (
            <button
              key={ev.id}
              type="button"
              onClick={(e) => onSelectEvent(ev, e.currentTarget)}
              className="group w-full flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-6 px-5 sm:px-7 py-4 sm:py-5 text-left hover:bg-[#5a1820]/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ebd096]"
            >
              {/* Date & Time + Table No */}
              <div className="flex items-center gap-3 lg:w-72 shrink-0 text-xs sm:text-sm text-[#dfd5c1]/85">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#d4af6a]/35 bg-[#5a1820]/40 text-[11px] font-semibold text-[#ebd096]">
                  {ev.number}
                </span>
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-[#d4af6a] shrink-0" />
                    <span>{formatDateTime(ev)}</span>
                  </span>
                  {ev.submissionDeadline && (
                    <span className="flex items-center gap-1.5 text-[11px] text-[#ebd096]/85 mt-0.5">
                      <Clock className="w-3 h-3 shrink-0" />
                      <span>Submit by {ev.submissionDeadline}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Event title */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <span className="hidden md:inline-flex text-[#ebd096]/90">
                  <EventIcon iconKey={ev.iconKey} className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-lg sm:text-xl font-semibold text-[#f5eedf] group-hover:text-[#ebd096] transition-colors truncate">
                    {ev.name}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#d9ceb8]/60">
                    {ev.tableLabel} &nbsp;·&nbsp; {formatPrizeSummary(ev)}
                  </p>
                </div>
              </div>

              {/* Entry Fee + Arrow */}
              <div className="flex items-center justify-between lg:justify-end gap-4 lg:w-48 shrink-0 text-xs sm:text-sm text-[#dfd5c1]/85">
                <span className="inline-flex items-center gap-1.5">
                  <Ticket className="w-3.5 h-3.5 text-[#d4af6a]" />
                  <span>{ev.entryFee || 'Pending'}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#d4af6a] opacity-65 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
