import { ArrowUpRight, ArrowUp, Archive } from 'lucide-react';
import { PREVIOUS_EDITIONS } from '../data/efexData';

/**
 * Previous Editions section — placed immediately after the 8 event tables
 * and before Know the Team.
 *
 * Ordered newest to oldest. Entries without working archive URLs are hidden
 * from clickable archive links so visitors never hit dead buttons.
 */
export function PreviousEditionsSection({ onReturnToHall }) {
  const publishedEditions = PREVIOUS_EDITIONS.filter(
    (ed) => typeof ed.archiveUrl === 'string' && ed.archiveUrl.trim().length > 0
  );

  return (
    <section
      id="previous-editions"
      className="relative bg-[#100b0c] border-t border-[#d4af6a]/20 py-20 sm:py-24 px-5 sm:px-10 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#d4af6a] mb-3">
              The Archive
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-[#f5eedf]">
              Previous <span className="italic gold-text-gradient pr-1">Editions</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onReturnToHall}
            className="self-start md:self-auto inline-flex items-center gap-2 rounded-full border border-[#d4af6a]/40 bg-[#1a0d10]/80 hover:bg-[#d4af6a] hover:text-[#0a0d0b] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#ebd096] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Return to Main Hall</span>
          </button>
        </div>

        {publishedEditions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {publishedEditions.map((ed) => (
              <a
                key={ed.year}
                href={ed.archiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group deco-border rounded-2xl bg-[#160e10] p-6 flex items-center justify-between gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#ebd096]/65"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#d4af6a] mb-1">
                    Archive · {ed.year}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#f5eedf] group-hover:text-[#ebd096] transition-colors">
                    {ed.title}
                  </h3>
                </div>
                <span className="shrink-0 w-10 h-10 rounded-full border border-[#d4af6a]/35 bg-[#d4af6a]/10 flex items-center justify-center text-[#ebd096] group-hover:bg-[#d4af6a] group-hover:text-[#0a0d0b] transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
            ))}
          </div>
        ) : (
          <div className="deco-border rounded-2xl bg-gradient-to-br from-[#1b0e11] via-[#120b0d] to-[#0c0d0c] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="shrink-0 w-12 h-12 rounded-xl bg-[#d4af6a]/12 border border-[#d4af6a]/35 flex items-center justify-center text-[#ebd096]">
              <Archive className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#f5eedf]">
                Official Archive Links Pending
              </h3>
              <p className="mt-1.5 text-sm text-[#d9ceb8]/75 max-w-2xl leading-relaxed">
                Past edition links (newest to oldest) will appear here once the official archive pages are published.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

