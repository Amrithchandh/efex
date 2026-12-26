import { ArrowUp } from 'lucide-react';
import { FEST_INFO } from '../data/efexData';

export function MinimalFooter({ onNavigate, onOpenQuickRegister }) {
  return (
    <footer className="bg-[#080b09] border-t border-[#d4af6a]/18 px-5 sm:px-10 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="max-w-md">
            <p className="font-display text-2xl font-bold tracking-[0.12em] text-[#ebd096]">
              {FEST_INFO.name}
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-[#d9ceb8]/65">
              {FEST_INFO.pendingNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.18em] text-[#d9ceb8]/80">
            <button
              type="button"
              onClick={() => onNavigate('experience')}
              className="hover:text-[#ebd096] transition-colors"
            >
              Experience
            </button>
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
              onClick={onOpenQuickRegister}
              className="text-[#ebd096] hover:text-[#f5eedf] transition-colors"
            >
              Quick Register
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-[#d4af6a]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] text-[#d9ceb8]/65">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
            <span>© 2027 Department of Mathematical Sciences, St. Joseph’s College (Autonomous), Devagiri.</span>
            <span className="hidden sm:inline text-[#d4af6a]/35">|</span>
            <span>Website by Amrid chandh R D and sana P</span>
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
