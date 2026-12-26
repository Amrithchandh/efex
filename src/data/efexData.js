/**
 * EFEX ’27 — Central Event & Content Configuration
 * ------------------------------------------------------------------
 * 5 individual events (01–05) across 3 grand hall stops.
 * Update this single file (and drop poster images into public/posters/)
 * when organisers confirm final details, rules, timings, venues,
 * registration links, teacher coordinators, and student coordinators.
 */

export const FEST_INFO = {
  name: 'EFEX ’27',
  edition: 'THE GRAND HALL',
  headline: 'ENTER THE HALL.',
  tagline: 'Five events. Three stops. One grand floor.',
  pendingNote:
    'Final event posters, rules, schedules, venues, fees, eligibility, coordinator contacts, and registration links are pending organiser confirmation.',
};

export const FRAME_SEQUENCES = {
  opendoor: {
    basePath: '/frames/opendoor',
    count: 96,
    ext: 'webp',
  },
  events: {
    basePath: '/frames/events',
    count: 193,
    ext: 'webp',
  },
};

export const STOPS = [
  {
    id: 'stop-1',
    number: 1,
    label: 'Stop 1',
    subtitle: 'eFootball & Auction',
    eventIds: ['efootball', 'auction'],
    frameIndex: 47,
  },
  {
    id: 'stop-2',
    number: 2,
    label: 'Stop 2',
    subtitle: 'Escape Room & Casino Games',
    eventIds: ['escape-room', 'casino-games'],
    frameIndex: 119,
  },
  {
    id: 'stop-3',
    number: 3,
    label: 'Stop 3',
    subtitle: 'Crorepathy',
    eventIds: ['crorepathy'],
    frameIndex: 185,
  },
];

/**
 * All 5 individual events (numbered 01–05).
 */
export const EVENTS = [
  {
    number: '01',
    id: 'efootball',
    stop: 1,
    side: 'Left',
    name: 'eFootball',
    category: 'Gaming',
    identifier: 'Gold football',
    iconKey: 'football',
    poster: null,
    details: null,
    guidelines: [],
    eligibility: null,
    teamSize: null,
    fee: null,
    schedule: null,
    venue: null,
    registrationUrl: null,
    teacherCoordinators: [],
    studentCoordinators: [],
  },
  {
    number: '02',
    id: 'auction',
    stop: 1,
    side: 'Right',
    name: 'Auction',
    category: 'Strategy',
    identifier: 'Gavel',
    iconKey: 'gavel',
    poster: null,
    details: null,
    guidelines: [],
    eligibility: null,
    teamSize: null,
    fee: null,
    schedule: null,
    venue: null,
    registrationUrl: null,
    teacherCoordinators: [],
    studentCoordinators: [],
  },
  {
    number: '03',
    id: 'escape-room',
    stop: 2,
    side: 'Left',
    name: 'Escape Room',
    category: 'Mystery',
    identifier: 'Key and lock',
    iconKey: 'keylock',
    poster: null,
    details: null,
    guidelines: [],
    eligibility: null,
    teamSize: null,
    fee: null,
    schedule: null,
    venue: null,
    registrationUrl: null,
    teacherCoordinators: [],
    studentCoordinators: [],
  },
  {
    number: '04',
    id: 'casino-games',
    stop: 2,
    side: 'Right',
    name: 'Casino Games',
    category: 'Games',
    identifier: 'Cards and chips',
    iconKey: 'cards',
    poster: null,
    details: null,
    guidelines: [],
    eligibility: null,
    teamSize: null,
    fee: null,
    schedule: null,
    venue: null,
    registrationUrl: null,
    teacherCoordinators: [],
    studentCoordinators: [],
  },
  {
    number: '05',
    id: 'crorepathy',
    stop: 3,
    side: 'Left',
    name: 'Crorepathy',
    category: 'Quiz',
    identifier: 'Quiz buzzer',
    iconKey: 'buzzer',
    poster: null,
    details: null,
    guidelines: [],
    eligibility: null,
    teamSize: null,
    fee: null,
    schedule: null,
    venue: null,
    registrationUrl: null,
    teacherCoordinators: [],
    studentCoordinators: [],
  },
];

export function getRegistrationState(url) {
  const clean = typeof url === 'string' ? url.trim() : '';
  if (clean.length > 0) {
    return { available: true, label: 'Register Now', href: clean };
  }
  return { available: false, label: 'Coming Soon', href: null };
}

export function getDisplayTitle(event) {
  return event.subtitle ? `${event.name} — ${event.subtitle}` : event.name;
}

export function getEventById(id) {
  return EVENTS.find((e) => e.id === id) || null;
}

export function getEventsForStop(stopNumber) {
  return EVENTS.filter((e) => e.stop === stopNumber);
}
