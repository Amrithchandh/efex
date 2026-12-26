import { useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { ScrollExperience } from './components/ScrollExperience';
import { EventsSection } from './components/EventsSection';
import { ScheduleSection } from './components/ScheduleSection';
import { MinimalFooter } from './components/MinimalFooter';
import { EventModal } from './components/EventModal';
import { QuickRegisterModal } from './components/QuickRegisterModal';

export default function App() {
  const lenisRef = useRef(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [quickRegisterOpen, setQuickRegisterOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('experience');

  // Initialize Lenis silky smooth scroll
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

  // Pause Lenis scroll while a modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedEvent || quickRegisterOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedEvent, quickRegisterOpen]);

  // Track active nav section
  useEffect(() => {
    const ids = ['experience', 'events', 'schedule'];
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
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const target = sectionId === 'experience' ? 0 : document.getElementById(sectionId);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.2 });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0d0b] text-[#f2eadb] overflow-x-clip">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenQuickRegister={() => setQuickRegisterOpen(true)}
      />

      <main>
        <ScrollExperience
          onSelectEvent={setSelectedEvent}
        />

        <EventsSection onSelectEvent={setSelectedEvent} />

        <ScheduleSection onSelectEvent={setSelectedEvent} />
      </main>

      <MinimalFooter
        onNavigate={handleNavigate}
        onOpenQuickRegister={() => setQuickRegisterOpen(true)}
      />

      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />

      <QuickRegisterModal
        open={quickRegisterOpen}
        onClose={() => setQuickRegisterOpen(false)}
        onSelectEvent={setSelectedEvent}
      />
    </div>
  );
}
