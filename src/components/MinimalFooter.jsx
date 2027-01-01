import { ArrowUp } from 'lucide-react';
import { FEST_INFO } from '../data/efexData';

export function MinimalFooter({ onNavigate, onOpenQuickRegister }) {
  return (
    <footer className="bg-[#080a09] border-t border-[#d4af6a]/20 px-5 sm:px-10 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="max-w-md flex items-center gap-4">
            <img
              src="/logo-efex.png"
              alt="EFEX 2027 logo"
              className="w-12 h-auto shrink-0 drop-shadow-[0_0_16px_rgba(212,175,106,0.3)]"
            />
            <div>
              <p className="font-display text-2xl font-bold tracking-[0.12em] text-[#ebd096]">
                {FEST_INFO.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#d9ceb8]/70">
                {FEST_INFO.department}, {FEST_INFO.institution}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs uppercase tracking-[0.16em] text-[#d9ceb8]/80">
            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="hover:text-[#ebd096] transition-colors"
            >
              Events
            </button>
            <button
              type="button"
              onClick={() => onNavigate('schedule')}
              className="hover:text-[#ebd096] transition-colors"
            >
              Schedule
            </button>
            <button
              type="button"
              onClick={() => onNavigate('previous-editions')}
              className="hover:text-[#ebd096] transition-colors"
            >
              Previous Editions
            </button>
            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="hover:text-[#ebd096] transition-colors"
            >
              Know the Team
            </button>
            <button
              type="button"
              onClick={onOpenQuickRegister}
              className="text-[#ebd096] hover:text-[#f5eedf] transition-colors"
            >
              Quick Register
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-[#d4af6a]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] text-[#d9ceb8]/65">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
            <span>{FEST_INFO.copyright}</span>
            <span className="hidden sm:inline text-[#d4af6a]/35">|</span>
            <span>{FEST_INFO.credits}</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('experience')}
            className="shrink-0 inline-flex items-center gap-1.5 text-[#d9ceb8]/80 hover:text-[#ebd096] transition-colors self-start sm:self-auto"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
