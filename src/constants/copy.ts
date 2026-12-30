/**
 * Every string this site shows, in one place.
 *
 * ── WHAT IS DELIBERATELY NOT HERE ──────────────────────────────────────────
 *
 * A company name, a registered address, a contact email, testimonials, client
 * logos and statistics. None of them are known, and inventing them on a page
 * that asks people for their email address is worse than leaving the gap
 * visible. Each one is a `TODO` below and renders as the design's own
 * "to be added" wording until somebody fills it in.
 *
 * English only. Do not install an i18n library.
 */

/** TODO before launch — the real registered details. Empty renders as a notice. */
export const COMPANY = {
  /** e.g. "Big Bright Day Events Ltd" */
  legalName: '',
  /** The registered address, one line. */
  address: '',
  /** The address enquiries are answered from. */
  email: '',
} as const

export const COPY = {
  brand: 'Big Bright Day',

  nav: {
    events: 'Events',
    services: 'What we plan',
    steps: 'How it works',
    contact: 'Contact',
  },

  hero: {
    title: 'We organise events from first idea to last song',
    lead: 'Public events, weddings, company days and private parties. Subscribe and new dates reach you by email.',
    primary: 'Get event emails',
    secondary: 'Plan an event with us',
    sceneAlt:
      'A striped marquee on a lawn in front of a large sun, with bunting and long tables',
  },

  events: {
    heading: 'Upcoming events',
    /*
     * The design's own empty state, which is the one this site ships. Its four
     * sample events are NOT shipped: a company advertising dates it has not
     * booked is the one thing an events page must not do.
     */
    empty:
      'No dates of this type yet. Subscribe below and we will email you when one is announced.',
    emptyAll:
      'No dates are announced yet. Subscribe below and we will email you when the first one is.',
    order: { label: 'Order', soonest: 'Soonest first', newest: 'Newest first' },
    filterLabel: 'Event type',
    all: 'All',
    venueTbc: 'venue to be confirmed',
    updates: 'Email me updates',
    details: 'See the details',
    cancelled: 'Cancelled',
  },

  services: {
    heading: 'What we plan',
    items: [
      {
        title: 'Public events',
        body: 'Festivals, markets, open-air concerts and family days, including permits, stage, suppliers and crowd plan.',
      },
      {
        title: 'Weddings',
        body: 'Venue search, schedule, catering, music and decor, with one person running the day so the couple does not have to.',
      },
      {
        title: 'Company events',
        body: 'Conferences, launches and team days, with registration, technical production and a clear budget report.',
      },
      {
        title: 'Private parties',
        body: 'Birthdays, anniversaries and family gatherings, at home, outdoors or in a hired venue.',
      },
    ],
  },

  steps: {
    heading: 'How planning works',
    items: [
      { title: 'Tell us the idea', body: 'Send the date, the guest count and what you have in mind.' },
      { title: 'Get a plan and budget', body: 'We propose a venue, a schedule and an itemised cost.' },
      { title: 'We book everything', body: 'Suppliers, permits and contracts are handled and shared with you.' },
      { title: 'Enjoy the day', body: 'Our team is on site from setup until the last box is packed.' },
    ],
  },

  subscribe: {
    heading: 'Hear about new events first',
    lead: 'We email you when an event is announced and again before it takes place. Choose only the types you care about.',
    privacy:
      'Your address is used for Big Bright Day event emails only. It is not shared with other companies or websites, and every email has an unsubscribe link.',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    legend: 'Send me news about',
    /** The exact sentence posted as `consent_text` and stored verbatim. */
    consent:
      'Yes, email me about new and upcoming Big Bright Day events. I can unsubscribe at any time.',
    submit: 'Subscribe',
    success: 'Check your inbox and press the link to confirm.',
    failure: 'This did not go through. Check your connection and try again.',
    interests: [
      { value: 'Public', label: 'Public events' },
      { value: 'Family', label: 'Family days' },
      { value: 'Music', label: 'Music' },
      { value: 'Business', label: 'Business events' },
    ],
  },

  enquiry: {
    heading: 'Plan an event with us',
    lead: 'A rough idea is enough. Tell us what you know so far and we will reply with questions or a first plan.',
    name: 'Your name',
    namePlaceholder: 'First name and surname',
    email: 'Email address',
    emailPlaceholder: 'you@example.com',
    type: 'Type of event',
    date: 'Date, if you have one',
    message: 'What are you planning?',
    messagePlaceholder: 'Roughly how many guests, where, and what the day should feel like',
    note: 'Sending an enquiry does not subscribe you to event emails.',
    submit: 'Send enquiry',
    success: 'Enquiry sent. We will reply by email.',
    failure: 'This did not go through. Check your connection and try again.',
    types: ['Public event', 'Wedding', 'Company event', 'Private party'],
  },

  footer: {
    beforeLaunch: 'Before launch',
    legalTodo:
      'Registered company name, address and contact email are added here once the events company provides them.',
    links: [
      { href: '/events', label: 'Events' },
      { href: '/contact', label: 'Contact' },
      { href: '/privacy', label: 'Privacy policy' },
      { href: '/terms', label: 'Terms' },
      { href: '/cookies', label: 'Cookies' },
    ],
  },
} as const
