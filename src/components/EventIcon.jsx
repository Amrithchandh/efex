import { Gavel, Lock, KeyRound, Gamepad2, Braces } from 'lucide-react';

/**
 * Crisp thematic icons matching the exact 8 EFEX ’27 event identifiers.
 */
export function EventIcon({ iconKey, className = 'w-6 h-6' }) {
  switch (iconKey) {
    case 'football':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <polygon points="12,7.2 15.6,9.8 14.2,14 9.8,14 8.4,9.8" fill="currentColor" fillOpacity="0.22" />
          <line x1="12" y1="2.5" x2="12" y2="7.2" />
          <line x1="21" y1="9" x2="15.6" y2="9.8" />
          <line x1="17.6" y1="19.6" x2="14.2" y2="14" />
          <line x1="6.4" y1="19.6" x2="9.8" y2="14" />
          <line x1="3" y1="9" x2="8.4" y2="9.8" />
        </svg>
      );
    case 'gavel':
      return <Gavel className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'keylock':
      return (
        <span className={`inline-flex items-center justify-center relative ${className}`} aria-hidden="true">
          <Lock className="w-[74%] h-[74%] -translate-x-[12%] -translate-y-[4%]" strokeWidth={1.6} />
          <KeyRound className="w-[54%] h-[54%] absolute -right-[6%] -bottom-[4%] rotate-12" strokeWidth={1.8} />
        </span>
      );
    case 'cards':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="4" width="11" height="15" rx="2" transform="rotate(-8 8.5 11.5)" />
          <rect x="9.5" y="5" width="11" height="15" rx="2" fill="currentColor" fillOpacity="0.1" />
          <circle cx="15" cy="12.5" r="2.6" />
          <path d="M15 9.9v5.2M12.4 12.5h5.2" strokeWidth="1.1" opacity="0.65" />
        </svg>
      );
    case 'controller':
      return <Gamepad2 className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'geometry':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(-28 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(28 12 12)" />
          <polygon points="12,6.2 17,9.2 17,14.8 12,17.8 7,14.8 7,9.2" fill="currentColor" fillOpacity="0.2" />
        </svg>
      );
    case 'brackets':
      return <Braces className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'buzzer':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M5.5 16a6.5 6.5 0 0 1 13 0" fill="currentColor" fillOpacity="0.22" />
          <rect x="3" y="16" width="18" height="3.5" rx="1.2" />
          <line x1="12" y1="3" x2="12" y2="5.6" />
          <line x1="5.2" y1="6.4" x2="7.1" y2="8.2" />
          <line x1="18.8" y1="6.4" x2="16.9" y2="8.2" />
        </svg>
      );
    default:
      return null;
  }
}
