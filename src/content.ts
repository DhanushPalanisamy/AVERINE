/**
 * All copy lives here. AVÉRINE is a placeholder concept brand for this demo —
 * the pieces, prices and specs are invented.
 */

export const brand = {
  name: 'AVÉRINE',
  collection: 'The Deep End',
  tagline: 'Fine jewelry for after hours',
};

export const nav = ['Collections', 'Studio', 'The Deep End', 'Journal'];

export const hero = {
  // Headline lines: roman parts render as capitals, italic parts stay lower-case.
  headline: [
    [{t: 'Born', i: true}, {t: ' in'}],
    [{t: 'still water.'}],
    [{t: 'Worn '}, {t: 'after', i: true}, {t: ' dark.'}],
  ],
  line: 'Pear-cut aqua tourmaline, set in 18K white gold.',
};

export type Product = {
  id: string;
  index: string;
  eyebrow: string;
  name: [string, string];
  material: string;
  description: string;
  image: string;
  specs: [label: string, value: string][];
  price: number;
};

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;

export const products: Product[] = [
  {
    id: 'undertow-drops',
    index: '01',
    eyebrow: 'Fine earrings',
    name: ['Undertow', 'Drops'],
    material: '18K white gold & aqua tourmaline',
    description:
      'A pair of pear-cut aqua tourmaline drops hung from round brilliant studs on a hidden articulated link, so they move a half-beat after you do.',
    image: media('earrings.webp'),
    specs: [
      ['Tourmaline', '2 × 2.05 ct'],
      ['Diamonds', '0.42 ct, D–F'],
      ['Drop', '28 mm'],
    ],
    price: 12400,
  },
  {
    id: 'deep-end-pendant',
    index: '02',
    eyebrow: 'Pendant necklace',
    name: ['Deep End', 'Pendant'],
    material: '18K white gold & aqua tourmaline',
    description:
      'One 3.1 ct pear in a four-claw basket, a single diamond at the bail and a chain fine enough to disappear against the skin.',
    image: media('pendant.webp'),
    specs: [
      ['Tourmaline', '3.10 ct'],
      ['Chain', '42 + 3 cm'],
      ['Metal', '18K white gold'],
    ],
    price: 9600,
  },
  {
    id: 'night-swim-ring',
    index: '03',
    eyebrow: 'Cocktail ring',
    name: ['Night Swim', 'Ring'],
    material: '18K white gold, tourmaline & diamond halo',
    description:
      'A pear-cut aqua tourmaline ringed in a halo of hand-set micro-diamonds, raised on a slim knife-edge band that sits flush with the finger beside it.',
    image: media('ring.webp'),
    specs: [
      ['Tourmaline', '3.40 ct'],
      ['Halo', '28 × 0.01 ct'],
      ['Band', '1.8 mm'],
    ],
    price: 16200,
  },
];

export const outro = {
  line1: 'Three pieces.',
  line2: ['One ', 'night swim.'],
};

export const closing = {
  eyebrow: 'The complete set',
  title: ['Take the whole', 'deep end'],
  body: 'Earrings, pendant and ring, cut from stones of the same parcel so their color matches under any light. Delivered in one case, hand-finished in our studio.',
  setNote: 'Set of three',
};

export const footer = {
  columns: [
    ['Shop', ['The Deep End', 'Earrings', 'Necklaces', 'Rings']],
    ['Studio', ['Our stones', 'Custom orders', 'Care & repairs', 'Book a viewing']],
    ['House', ['Journal', 'Stores', 'Contact', 'Careers']],
  ] as [string, string[]][],
  concept: 'AVÉRINE is a concept brand made for a design study. Pieces, prices and imagery are fictional.',
};

export type InfoEntry = {
  eyebrow: string;
  title: string;
  body: string;
  details: [string, string][];
};

export const infoSections: Record<string, InfoEntry> = {
  Studio: {
    eyebrow: 'AVÉRINE Studio',
    title: 'Hand-set in small batches',
    body: 'Every piece in The Deep End is cast in 18K white gold and set under microscope so the gallery stays thin and the stone sits low to the skin.',
    details: [
      ['Craft', 'Single-bench finishing'],
      ['Metal', 'Recycled 18K white gold'],
      ['Hours', 'Mon–Sat · 11:00–19:00'],
    ],
  },
  Journal: {
    eyebrow: 'Journal',
    title: 'Notes from after hours',
    body: 'The Deep End studies how copper-bearing tourmaline holds light after sunset—brightest against dark water, quietest on bare skin.',
    details: [
      ['Issue 01', 'Still Water & Night Light'],
      ['Issue 02', 'Matching Stones From One Parcel'],
      ['Reading time', '4 minutes'],
    ],
  },
  Account: {
    eyebrow: 'Private Client',
    title: 'Client registry',
    body: 'Private viewing appointments, bespoke sizing notes, and parcel reservations are coordinated directly with our studio concierge.',
    details: [
      ['Status', 'Guest preview'],
      ['Concierge', 'concierge@averine.example'],
      ['Services', 'Private viewings & sizing'],
    ],
  },
  'Our stones': {
    eyebrow: 'Gemology',
    title: 'Matched aqua tourmalines',
    body: 'Each pear-cut tourmaline is selected from a single rough parcel so the earrings, pendant, and ring share the same luminous teal hue.',
    details: [
      ['Origin', 'Brazil'],
      ['Cut', 'Modified pear brilliant'],
      ['Grading', 'Eye-clean, natural color'],
    ],
  },
  'Custom orders': {
    eyebrow: 'Bespoke',
    title: 'Made to your measurements',
    body: 'Chain lengths, ring sizes, and custom stone pairings can be tailored to order with a 4–6 week bench lead time.',
    details: [
      ['Lead time', '4–6 weeks'],
      ['Sizing', 'Complimentary first resize'],
      ['Engraving', 'Included inside band'],
    ],
  },
  'Care & repairs': {
    eyebrow: 'Aftercare',
    title: 'Lifetime studio care',
    body: 'Bring or send any AVÉRINE piece for ultrasonic cleaning, prong inspection, and white-gold rhodium polishing once a year.',
    details: [
      ['Annual check', 'Complimentary'],
      ['Cleaning', 'Warm mild soap & soft brush'],
      ['Insurance', 'Insured return transit'],
    ],
  },
  Stores: {
    eyebrow: 'Salons',
    title: 'By appointment',
    body: 'Private viewing rooms are open by reservation so you can inspect the collection in both daylight and evening light.',
    details: [
      ['Tamil Nadu', 'Salem · Private Salon'],
      ['London', 'Mayfair · Mount Street'],
      ['Hours', 'By appointment'],
    ],
  },
  Contact: {
    eyebrow: 'Contact',
    title: 'Speak with the studio',
    body: 'Questions on stone weights, sizing, or private viewings are answered within one business day.',
    details: [
      ['Email', 'concierge@averine.example'],
      ['Phone', '+91 22 4000 0190'],
      ['Response', 'Within 24 hours'],
    ],
  },
  Careers: {
    eyebrow: 'House',
    title: 'Join the bench',
    body: 'We welcome inquiries from bench jewelers, gemologists, and client advisors who care deeply about proportion and finish.',
    details: [
      ['Bench', 'Stone setters & polishers'],
      ['Client', 'Private client advisors'],
      ['Apply', 'studio@averine.example'],
    ],
  },
};

export const formatPrice = (n: number) =>
  new Intl.NumberFormat('en-IN', {style: 'currency', currency: 'INR', maximumFractionDigits: 0}).format(n);
