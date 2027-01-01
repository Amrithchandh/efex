/**
 * EFEX 2027 — Central Event & Content Configuration
 * ------------------------------------------------------------------
 * Institution: St. Joseph’s College (Autonomous), Devagiri
 * Department:  Department of Mathematical Sciences
 *
 * Source of truth for all 8 events, coordinators, registration links,
 * previous editions, and team directory.
 *
 * IMPORTANT:
 * - Never invent missing dates, fees, prizes, phone numbers, or Airtable URLs.
 * - Pending fields stay `null` / `[]` so the UI displays clean pending states.
 * - Registration buttons strictly show "Registration Link Pending" (disabled)
 *   until a real Airtable URL is added to `registrationUrl`.
 * - Internal verification notes are kept in code comments ONLY and are
 *   never rendered to visitors.
 */

export const FEST_INFO = {
  name: 'EFEX 2027',
  shortName: 'EFEX ’27',
  institution: 'St. Joseph’s College (Autonomous), Devagiri',
  department: 'Department of Mathematical Sciences',
  edition: 'THE GRAND HALL',
  headline: 'ENTER THE HALL.',
  tagline: 'Eight events. One grand casino floor.',
  copyright:
    '© 2027 Department of Mathematical Sciences, St. Joseph’s College (Autonomous), Devagiri.',
  credits: 'Website by Amrid chandh R D and sana P',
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

/**
 * Normalize Indian phone strings into strict tel: and WhatsApp URLs.
 * Only call for verified phone numbers.
 */
export function buildCallUrl(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return null;
  const full = digits.startsWith('91') && digits.length === 12 ? digits : `91${digits}`;
  return `tel:+${full}`;
}

export function buildWhatsAppUrl(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return null;
  const full = digits.startsWith('91') && digits.length === 12 ? digits : `91${digits}`;
  return `https://wa.me/${full}`;
}

/**
 * Shared registration resolver used by every Event Information Panel
 * and the Quick Register modal.
 * Never displays "Registration Closed" unless officially confirmed.
 */
export function getRegistrationState(url, closed = false) {
  if (closed) {
    return { available: false, label: 'Registration Closed', href: null };
  }
  const clean = typeof url === 'string' ? url.trim() : '';
  if (clean.length > 0) {
    return { available: true, label: 'Apply Now', href: clean };
  }
  return { available: false, label: 'Registration Link Pending', href: null };
}

/**
 * All 8 individual events (numbered 01–08).
 * Internal pending verification items are kept strictly in comments below each event.
 */
export const EVENTS = [
  {
    number: '01',
    id: 'efootball',
    tableLabel: 'Table 01',
    name: 'E-Football',
    category: 'Gaming',
    identifier: 'Gold football',
    iconKey: 'football',
    poster: null, // Drop image into public/posters/ and set path e.g. '/posters/01-efootball.jpg'
    date: '8 January 2027',
    time: '5:00 PM',
    submissionDeadline: null,
    entryFee: '₹60',
    prizes: [{ label: 'Prize Pool', amount: '₹6,000' }],
    eligibility: 'Open to eligible participants (check official instructions)',
    highlightNote: null,
    details: 'Compete head-to-head in E-Football on the grand floor with knock-out match rules.',
    guidelines: [
      'Set the match duration to 8 minutes. Turn off extra time and penalty kicks.',
      'Set the condition to Random. Team strength is unlimited.',
      'The listed substitution setting is 6/6. The rules also allow both players to agree on the substitution count.',
      'Play fairly. If you suspect a foul, exit immediately and send evidence to the administrator.',
      'If the connection lags, stop the match and play the remaining minutes after reconnecting.',
      'Do not disconnect during a clear scoring opportunity. Submit proof if this happens. A goal will be awarded upon verification.',
      'Check all tournament settings before starting. Complaints will not be accepted after the match ends.',
    ],
    studentCoordinators: [
      {
        name: 'Jatin T',
        role: 'Student Coordinator',
        phone: '+91 95679 63861',
        verified: true,
      },
      {
        name: 'Fouz',
        role: 'Student Coordinator',
        phone: '+91 96058 32788',
        verified: true,
      },
    ],
    registrationUrl: null, // Airtable link pending
    registrationClosed: false,
    // Internal verification: substitution rule conflict, lag during scoring chances, venue & prize breakdown
  },
  {
    number: '02',
    id: 'auction',
    tableLabel: 'Table 02',
    name: 'Auction',
    category: 'Strategy',
    identifier: 'Gavel',
    iconKey: 'gavel',
    poster: null,
    date: '11 January 2027',
    time: '9:30 AM',
    submissionDeadline: null,
    entryFee: '₹500 per team',
    prizes: [
      { label: 'First Prize', amount: '₹8,000' },
      { label: 'Second Prize', amount: '₹4,000' },
    ],
    eligibility: 'Team event (team size pending confirmation)',
    highlightNote: null,
    details: 'Start with a preliminary quiz and bid your way to victory in the final eight-team auction round.',
    guidelines: [
      'All teams start with a preliminary quiz.',
      'The eight highest-scoring teams qualify for the auction round.',
      'The team with the highest score in the auction round wins.',
    ],
    studentCoordinators: [
      {
        name: 'Aju Krishna V',
        role: 'Student Coordinator',
        phone: '+91 99408 12098',
        verified: true,
      },
    ],
    registrationUrl: null, // Airtable link pending
    registrationClosed: false,
    // Internal verification: team size and venue
  },
  {
    number: '03',
    id: 'ace-of-fate',
    tableLabel: 'Table 03',
    name: 'Ace of Fate (Escape Room)',
    category: 'Mystery',
    identifier: 'Key and lock',
    iconKey: 'keylock',
    poster: null,
    date: '12 January 2027',
    time: null,
    submissionDeadline: null,
    entryFee: '₹200',
    prizes: [{ label: 'Prize Pool', amount: '₹9,000' }],
    eligibility: 'Students from Devagiri and all other colleges (teams of 2–4 members; any number of teams per college)',
    highlightNote: null,
    details: 'Your move, your fate. Solve clues using logic and teamwork to escape before time runs out.',
    guidelines: [
      'Your move, your fate. Solve clues using logic and teamwork to escape before time runs out.',
      'Teams must have 2 to 4 members.',
      'Students from Devagiri and all other colleges may enter. Each college may send any number of teams.',
      'Bring a valid ID card.',
      'An elimination round will shortlist teams.',
      'Discussion between teams or damage to props leads to disqualification.',
      'The organising committee’s decision is final. Any rule violation leads to immediate disqualification.',
    ],
    studentCoordinators: [
      {
        name: 'Ashitha',
        role: 'Student Coordinator',
        phone: '+91 88482 68303',
        verified: true,
      },
    ],
    registrationUrl: null, // Airtable link pending
    registrationClosed: false,
    // Internal verification: time, venue, prize breakdown
  },
  {
    number: '04',
    id: 'casino-games',
    tableLabel: 'Table 04',
    name: 'Casino Games',
    category: 'Games',
    identifier: 'Cards and chips',
    iconKey: 'cards',
    poster: null,
    date: '12 January 2027',
    time: null,
    submissionDeadline: null,
    entryFee: '₹100',
    prizes: [{ label: 'Prize Pool', amount: '₹8,000' }],
    eligibility: 'Students from all colleges in teams of two (multiple teams per college welcome)',
    highlightNote: 'No real-money betting is involved — each team plays with a fixed allocation of tokens.',
    details: 'Compete in pairs across classic token-based casino challenges to finish with the highest stack.',
    guidelines: [
      'Students from all colleges may enter in teams of two. Multiple teams from one college are welcome.',
      'Bring a valid college ID and report on time.',
      'A preliminary elimination round will shortlist teams.',
      'Each team receives a fixed allocation of tokens. No real-money betting is involved.',
      'Cheating or interfering with other teams leads to disqualification.',
      'The team with the most tokens wins. A tie-breaker will be held if needed.',
      'The organising committee’s decision is final and binding.',
    ],
    studentCoordinators: [
      {
        name: 'Febiya Joseph',
        role: 'Student Coordinator',
        phone: '+91 77368 59597',
        verified: true,
      },
    ],
    registrationUrl: null, // Airtable link pending
    registrationClosed: false,
    // Internal verification: time, venue, prize breakdown
  },
  {
    number: '05',
    id: 'mini-militia',
    tableLabel: 'Table 05',
    name: 'Mini Militia',
    category: 'Gaming',
    identifier: 'Game controller',
    iconKey: 'controller',
    poster: null,
    date: null,
    time: '3:10 PM',
    submissionDeadline: null,
    entryFee: '₹60',
    prizes: [
      { label: 'First Prize', amount: '₹3,000' },
      { label: 'Second Prize', amount: '₹1,000' },
    ],
    eligibility: 'All students in teams of two (duos)',
    highlightNote: null,
    details: 'Squad up in Classic mode duos and outlast up to seven teams per match.',
    guidelines: [
      'All students may enter in teams of two (duos).',
      'Only Mini Militia Classic mode is allowed.',
      'Each match has a maximum of seven teams.',
      'Organisers choose the maps and weapons.',
      'Cheats, hacks and mods are prohibited. Any unfair play leads to immediate disqualification.',
      'Players must provide their own devices and internet connection.',
      'Follow the organisers’ instructions. Their decision is final.',
    ],
    studentCoordinators: [
      {
        name: 'Devanarayan',
        role: 'Student Coordinator',
        phone: '+91 97785 90936',
        verified: true,
      },
    ],
    registrationUrl: null, // Airtable link pending
    registrationClosed: false,
    // Internal verification: date, venue
  },
  {
    number: '06',
    id: 'crorepathy',
    tableLabel: 'Table 06',
    name: 'Crorepathy',
    category: 'Quiz',
    identifier: 'Quiz buzzer',
    iconKey: 'buzzer',
    poster: null,
    date: '12 January 2027',
    time: '9:00 AM',
    submissionDeadline: null,
    entryFee: '₹100',
    prizes: [
      { label: 'First Prize', amount: '₹6,000' },
      { label: 'Second Prize', amount: '₹4,000' },
    ],
    eligibility: 'Students from all colleges (individual or team of exactly two)',
    highlightNote: null,
    details: 'A high-stakes three-round quiz challenge testing speed, accuracy, and composure.',
    guidelines: [
      'The competition has three rounds.',
      'Students from all colleges are eligible.',
      'Register individually or in a team of exactly two.',
      'A valid college ID is required for entry.',
      'Report on time. Late arrivals cannot participate.',
      'Mobile phones, calculators, smartwatches and all other electronic gadgets are prohibited during the competition.',
      'Any rule violation leads to immediate disqualification.',
    ],
    studentCoordinators: [
      {
        name: 'Nedya',
        role: 'Student Coordinator',
        phone: '+91 70348 30799',
        verified: true,
      },
      {
        name: 'Hrishikesh',
        role: 'Student Coordinator',
        phone: '+91 98463 00059',
        verified: true,
      },
    ],
    registrationUrl: null, // Airtable link pending
    registrationClosed: false,
    // Internal verification: confirm event title, venue, and solo/team fee
  },
  {
    number: '07',
    id: 'mathematics-presentation',
    tableLabel: 'Table 07',
    name: 'Mathematics Presentation',
    category: 'Mathematics',
    identifier: 'Geometric model',
    iconKey: 'geometry',
    poster: null,
    date: '6 January 2027',
    time: '10:00 AM',
    submissionDeadline: '6:00 PM on 5 January 2027', // Kept strictly separate from event date
    entryFee: '₹100',
    prizes: [{ label: 'Prize Pool', amount: '₹4,000' }],
    eligibility: 'All undergraduate and postgraduate students (individual or team of two)',
    highlightNote: null,
    details: 'Present original mathematical ideas clearly in English within a focused 7-minute session.',
    guidelines: [
      'Open to all undergraduate and postgraduate students.',
      'Enter individually or in a team of two.',
      'The topic will be announced 2–3 days before the event.',
      'Each presentation lasts 7 minutes, followed by 3 minutes of questions and answers.',
      'Present in English.',
      'Submit a PPT, PPTX or PDF file by 6:00 PM on 5 January 2027.',
      'Bring the presentation file and a backup copy.',
      'Present original work relevant to the announced topic.',
      'The judges’ decision is final.',
    ],
    studentCoordinators: [
      {
        name: 'Niha P',
        role: 'Student Coordinator',
        phone: '+91 75103 28869',
        verified: true,
      },
    ],
    registrationUrl: null, // Mathematics-specific Airtable link pending
    registrationClosed: false,
    // Internal verification: venue, prize allocation, submission channel
  },
  {
    number: '08',
    id: 'computer-science-presentation',
    tableLabel: 'Table 08',
    name: 'Computer Science Presentation',
    category: 'Computer Science',
    identifier: 'Code brackets',
    iconKey: 'brackets',
    poster: null,
    date: '7 January 2027',
    time: '10:00 AM',
    submissionDeadline: '6:00 PM on 6 January 2027', // Kept strictly separate from event date
    entryFee: '₹100',
    prizes: [{ label: 'Prize Pool', amount: '₹4,000' }],
    eligibility: 'All undergraduate and postgraduate students (individual or team of two)',
    highlightNote: null,
    details: 'Present original computer science concepts clearly in English within a focused 7-minute session.',
    guidelines: [
      'Open to all undergraduate and postgraduate students.',
      'Enter individually or in a team of two.',
      'The topic will be announced 2–3 days before the event.',
      'Each presentation lasts 7 minutes, followed by 3 minutes of questions and answers.',
      'Present in English.',
      'Submit a PPT, PPTX or PDF file by 6:00 PM on 6 January 2027.',
      'Bring the presentation file and a backup copy.',
      'Present original work relevant to the announced topic.',
      'The judges’ decision is final.',
    ],
    studentCoordinators: [
      {
        name: 'Niha P',
        role: 'Student Coordinator',
        phone: '+91 75103 28869',
        verified: true,
      },
    ],
    registrationUrl: null, // Computer Science-specific Airtable link pending
    registrationClosed: false,
    // Internal verification: venue, prize allocation, submission channel
  },
];

/**
 * Previous Editions — ordered newest to oldest.
 * Entries without a working `archiveUrl` are automatically hidden from clickable links.
 */
export const PREVIOUS_EDITIONS = [
  {
    year: '2026',
    title: 'EFEX 2026',
    archiveUrl: null, // Official archive link pending
  },
  {
    year: '2025',
    title: 'EFEX 2025',
    archiveUrl: null, // Official archive link pending
  },
];

/**
 * Know the Team directory — three required categories.
 * Do not invent names or contact information for pending slots.
 */
export const TEAM_CATEGORIES = [
  {
    id: 'main-coordinator',
    title: 'Main Coordinator',
    members: [], // Pending confirmation
  },
  {
    id: 'registration-coordinator',
    title: 'Registration Coordinator',
    members: [], // Pending confirmation
  },
  {
    id: 'other-coordinators',
    title: 'Other Coordinators',
    members: [
      {
        name: 'Jatin T',
        role: 'E-Football Coordinator',
        phone: '+91 95679 63861',
        verified: true,
      },
      {
        name: 'Fouz',
        role: 'E-Football Coordinator',
        phone: '+91 96058 32788',
        verified: true,
      },
      {
        name: 'Aju Krishna V',
        role: 'Auction Coordinator',
        phone: '+91 99408 12098',
        verified: true,
      },
      {
        name: 'Ashitha',
        role: 'Ace of Fate (Escape Room) Coordinator',
        phone: '+91 88482 68303',
        verified: true,
      },
      {
        name: 'Febiya Joseph',
        role: 'Casino Games Coordinator',
        phone: '+91 77368 59597',
        verified: true,
      },
      {
        name: 'Devanarayan',
        role: 'Mini Militia Coordinator',
        phone: '+91 97785 90936',
        verified: true,
      },
      {
        name: 'Nedya',
        role: 'Crorepathy Coordinator',
        phone: '+91 70348 30799',
        verified: true,
      },
      {
        name: 'Hrishikesh',
        role: 'Crorepathy Coordinator',
        phone: '+91 98463 00059',
        verified: true,
      },
      {
        name: 'Niha P',
        role: 'Mathematics & CS Presentation Coordinator',
        phone: '+91 75103 28869',
        verified: true,
      },
      {
        name: 'Rabeeh',
        role: 'Coordinator',
        phone: '+91 94975 96854',
        verified: true,
      },
    ],
  },
];

export function getDisplayTitle(event) {
  return event.name;
}

export function getEventById(id) {
  return EVENTS.find((e) => e.id === id) || null;
}

export function formatDateTime(event) {
  if (event.date && event.time) return `${event.date} · ${event.time}`;
  if (event.date) return `${event.date} · Time pending`;
  if (event.time) return `Date pending · ${event.time}`;
  return 'Pending';
}

export function formatPrizeSummary(event) {
  if (!event.prizes || event.prizes.length === 0) return 'Pending';
  if (event.prizes.length === 1) return event.prizes[0].amount;
  return event.prizes.map((p) => `${p.label}: ${p.amount}`).join(' · ');
}
