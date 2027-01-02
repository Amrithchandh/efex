import { useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { ScrollExperience } from './components/ScrollExperience';
import { EventsSection } from './components/EventsSection';
import { ScheduleSection } from './components/ScheduleSection';
import { PreviousEditionsSection } from './components/PreviousEditionsSection';
import { KnowTheTeamSection } from './components/KnowTheTeamSection';
import { MinimalFooter } from './components/MinimalFooter';
import { EventModal } from './components/EventModal';
import { CoordinatorModal } from './components/CoordinatorModal';
import { QuickRegisterModal } from './components/QuickRegisterModal';
import { CasinoAssistant } from './components/CasinoAssistant';

export default function App() {
  const lenisRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedCoordinatorEvent, setSelectedCoordinatorEvent] = useState(null);
  const [quickRegisterOpen, setQuickRegisterOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('experience');
  const [showSkipIntro, setShowSkipIntro] = useState(true);
  const [cornerAnchor, setCornerAnchor] = useState(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause background smooth scroll while any modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedEvent || selectedCoordinatorEvent || quickRegisterOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedEvent, selectedCoordinatorEvent, quickRegisterOpen]);

  // Track active nav section & whether Skip Intro should show
  useEffect(() => {
    const ids = ['experience', 'events', 'schedule', 'previous-editions', 'team'];
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = 'experience';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) {
          current = id;
        }
      }
      setActiveSection(current);

      const eventsEl = document.getElementById('events');
      setShowSkipIntro(eventsEl ? window.scrollY < eventsEl.offsetTop - 80 : true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const target = sectionId === 'experience' ? 0 : document.getElementById(sectionId);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.1 });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSkipIntro = useCallback(() => {
    const eventsEl = document.getElementById('events');
    if (!eventsEl) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(eventsEl, { duration: 0.9 });
    } else {
      eventsEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // Return focus cleanly to the exact table trigger that opened a modal
  const restoreFocus = useCallback(() => {
    const el = lastTriggerRef.current;
    if (el && typeof el.focus === 'function') {
      requestAnimationFrame(() => el.focus({ preventScroll: true }));
    }
  }, []);

  const handleOpenEvent = useCallback((ev, triggerEl = null) => {
    if (triggerEl) lastTriggerRef.current = triggerEl;
    setSelectedCoordinatorEvent(null);
    setSelectedEvent(ev);
  }, []);

  const handleOpenCoordinator = useCallback((ev, triggerEl = null) => {
    if (triggerEl) lastTriggerRef.current = triggerEl;
    setSelectedEvent(null);
    setSelectedCoordinatorEvent(ev);
  }, []);

  const handleCloseEvent = useCallback(() => {
    setSelectedEvent(null);
    restoreFocus();
  }, [restoreFocus]);

  const handleCloseCoordinator = useCallback(() => {
    setSelectedCoordinatorEvent(null);
    restoreFocus();
  }, [restoreFocus]);

  const handleCornerAnchor = useCallback((pos) => {
    setCornerAnchor((prev) => {
      if (!prev && !pos) return prev;
      if (prev && pos && Math.abs(prev.x - pos.x) <= 2 && Math.abs(prev.y - pos.y) <= 2) {
        return prev;
      }
      return pos;
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0d0b] text-[#f2eadb] overflow-x-clip">
      <Navbar
        activeSection={activeSection}
        showSkipIntro={showSkipIntro}
        onNavigate={handleNavigate}
        onSkipIntro={handleSkipIntro}
        onOpenQuickRegister={() => setQuickRegisterOpen(true)}
        onOpenAssistant={() => setAssistantOpen(true)}
      />

      <main>
        <ScrollExperience
          onSelectEvent={handleOpenEvent}
          onSkipIntro={handleSkipIntro}
          onCornerAnchor={handleCornerAnchor}
        />

        <EventsSection
          onSelectEvent={handleOpenEvent}
          onSelectCoordinator={handleOpenCoordinator}
        />

        <PreviousEditionsSection onReturnToHall={handleSkipIntro} />

        <KnowTheTeamSection />

        <ScheduleSection onSelectEvent={handleOpenEvent} />
      </main>

      <MinimalFooter
        onNavigate={handleNavigate}
        onOpenQuickRegister={() => setQuickRegisterOpen(true)}
      />

      <EventModal event={selectedEvent} onClose={handleCloseEvent} />

      <CoordinatorModal
        event={selectedCoordinatorEvent}
        onClose={handleCloseCoordinator}
      />

      <QuickRegisterModal
        open={quickRegisterOpen}
        onClose={() => setQuickRegisterOpen(false)}
        onSelectEvent={handleOpenEvent}
      />

      <CasinoAssistant
        open={assistantOpen}
        setOpen={setAssistantOpen}
        anchor={cornerAnchor}
        onSelectEvent={handleOpenEvent}
      />
    </div>
  );
}
