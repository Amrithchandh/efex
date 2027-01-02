import { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X, FastForward } from 'lucide-react';

export function Navbar({
  activeSection,
  showSkipIntro,
  onNavigate,
  onSkipIntro,
  onOpenQuickRegister,
  onOpenAssistant,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { id: 'experience', label: 'Hall' },
    { id: 'events', label: 'Events' },
    { id: 'schedule', label: 'Schedule' },
    { id: 'previous-editions', label: 'Previous Editions' },
    { id: 'team', label: 'Team' },
  ];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none px-3.5 sm:px-7 py-3.5 sm:py-4 flex flex-col items-end gap-2">
      <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5">
        {/* Skip Animation quick control on tablet/desktop (phones have bottom Skip Animation pill) */}
        {showSkipIntro && (
          <button
            type="button"
            onClick={onSkipIntro}
            className="hidden sm:flex items-center gap-1.5 rounded-full bg-[#1a0d10]/85 backdrop-blur-md border border-[#d4af6a]/35 hover:border-[#ebd096]/70 px-3.5 py-2 text-[11px] font-medium tracking-wide text-[#ebd096] whitespace-nowrap transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>Skip Intro</span>
          </button>
        )}

        {/* Desktop floating navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center rounded-full bg-[#0a0d0b]/82 backdrop-blur-md border border-[#d4af6a]/25 p-1"
        >
          {links.map((link) => {
            const active = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096] ${
                  active
                    ? 'bg-[#d4af6a]/22 text-[#ebd096]'
                    : 'text-[#d9ceb8]/85 hover:text-[#f2eadb]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onOpenAssistant}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide text-[#ebd096] hover:bg-[#d4af6a]/20 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
          >
            AI Assist
          </button>
        </nav>

        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onOpenQuickRegister();
          }}
          className="flex items-center gap-1.5 rounded-full bg-[#5a1820]/90 backdrop-blur-md border border-[#d4af6a]/45 hover:bg-[#d4af6a] hover:text-[#0a0d0b] px-3.5 sm:px-5 py-2 text-xs font-semibold tracking-wide text-[#f5ede0] whitespace-nowrap touch-manipulation transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
        >
          <span>Quick Register</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>

        {/* Mobile / tablet menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full bg-[#0a0d0b]/88 backdrop-blur-md border border-[#d4af6a]/35 text-[#ebd096] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Accessible mobile dropdown menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto lg:hidden w-56 rounded-2xl bg-[#0e0b0c]/95 backdrop-blur-lg border border-[#d4af6a]/35 shadow-2xl p-2 flex flex-col gap-1"
        >
          {links.map((link) => {
            const active = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096] ${
                  active
                    ? 'bg-[#5a1820]/60 text-[#ebd096]'
                    : 'text-[#e8decb] hover:bg-white/[0.06]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAssistant();
            }}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#ebd096] bg-[#d4af6a]/10 hover:bg-[#d4af6a]/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd096]"
          >
            AI Assist
          </button>
        </nav>
      )}
    </header>
  );
}
