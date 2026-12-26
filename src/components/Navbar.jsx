import { ArrowUpRight } from 'lucide-react';

export function Navbar({ activeSection, onNavigate, onOpenQuickRegister }) {
  const links = [
    { id: 'experience', label: 'Experience' },
    { id: 'events', label: 'Events' },
    { id: 'schedule', label: 'Schedule' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none px-4 sm:px-7 py-4 flex items-center justify-end gap-2 sm:gap-2.5">
      {/* Floating navigation + Quick Register (top-left pill removed per user design) */}
      <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5">
        <nav
          aria-label="Primary"
          className="hidden sm:flex items-center rounded-full bg-[#0a0d0b]/78 backdrop-blur-md border border-[#d4af6a]/22 p-1"
        >
          {links.map((link) => {
            const active = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${
                  active
                    ? 'bg-[#d4af6a]/20 text-[#ebd096]'
                    : 'text-[#d9ceb8]/80 hover:text-[#f2eadb]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onOpenQuickRegister}
          className="flex items-center gap-1.5 rounded-full bg-[#131f19]/88 backdrop-blur-md border border-[#d4af6a]/45 hover:bg-[#d4af6a] hover:text-[#0a0d0b] px-4 sm:px-5 py-2 text-xs font-semibold tracking-wide text-[#ebd096] transition-all"
        >
          <span>Quick Register</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
}
