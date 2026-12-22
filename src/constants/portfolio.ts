import { PERSONAL_INFO } from '@/constants';

/**
 * Content for the "room" portfolio experience.
 * Every garment on the rail, its case study, and the list-view sections live here —
 * edit this file to change copy without touching components.
 */

export type Filter = 'About' | 'Projects' | 'Experience' | 'Awards';

export interface RoomItem {
  id: string;
  /** Short category shown on the garment, e.g. "AI · RAG". */
  cat: string;
  when: string;
  title: string;
  /** One- or two-line summary on the garment. */
  desc: string;
  /** Headline outcome, shown in amber. */
  out: string;
  tags: string[];
  /** Garment colours (gradient top → bottom). */
  c1: string;
  c2: string;
  filter: Filter;
  /** "Good fit if you need…" line for clients. */
  fit: string;
  /** About garment only. */
  photo?: boolean;
  lede?: string;
  cta?: string;
  /** Case-study content (all garments except About). */
  problem?: string;
  points?: string[];
  result?: string;
  stack?: string[];
  link?: { label: string; url: string };
}

const GH = PERSONAL_INFO.github;

export const ROOM_ITEMS: RoomItem[] = [
  {
    id: 'about',
    cat: 'About',
    when: 'Hire me',
    title: 'Hi, I’m Arpit.',
    desc: 'Full-stack & AI engineer in New Delhi. I turn fuzzy product ideas into working, maintainable software.',
    out: 'NSUT × IIT Madras · dual degree',
    tags: [],
    c1: '#3B342D',
    c2: '#1A1715',
    filter: 'About',
    photo: true,
    cta: 'Meet me',
    fit: 'Founders who want to know who they’d be working with',
    lede: 'Full-stack & AI engineer in New Delhi. Dual degree — B.Tech at NSUT and BS in Data Science at IIT Madras.',
  },
  {
    id: 'industrial-ai',
    cat: 'AI · RAG',
    when: '2025',
    title: 'Industrial Knowledge AI',
    desc: 'Ask questions in plain English over hundreds of industrial PDFs — answers come with their source.',
    out: 'Every answer cites its source',
    tags: ['Python', 'FastAPI', 'Neo4j', 'Gemini'],
    c1: '#1F4A47',
    c2: '#0F2422',
    filter: 'Projects',
    fit: 'Chat over your company docs · internal knowledge search',
    problem: 'Engineers lose hours digging through hundreds of manuals, specs and reports to answer one question.',
    points: [
      'Hybrid retrieval — ChromaDB vector search fused with a Neo4j knowledge graph for cross-document answers.',
      'Ingestion pipeline: PDF extraction, overlap chunking, embeddings and entity extraction into the graph.',
      'Gemini answers restricted to retrieved context; the AI layer runs as its own FastAPI service.',
    ],
    result: 'Answers grounded in — and linked to — the source document.',
    stack: ['Python', 'FastAPI', 'Spring Boot', 'React', 'ChromaDB', 'Neo4j', 'Gemini'],
    link: { label: 'GitHub', url: 'https://github.com/arpitkumarsingh930/IndustrialAI' },
  },
  {
    id: 'realityscale',
    cat: 'Internship',
    when: 'Nov 25 – Jan 26',
    title: 'RealityScale',
    desc: 'Software Engineer. Reusable React components, live dashboards, secure auth and faster SQL.',
    out: 'Shipped to production',
    tags: ['React', 'SQL', 'Auth', 'APIs'],
    c1: '#2A3266',
    c2: '#14183A',
    filter: 'Experience',
    fit: 'Adding a developer who ships features end-to-end',
    problem: 'A growing product needed features shipped quickly without the frontend turning into a tangle.',
    points: [
      'Built reusable React components, dynamic dashboards and secure authentication flows.',
      'Designed and optimised SQL schemas and backend APIs for faster queries.',
      'Worked with cross-functional teams — code reviews, debugging and performance tuning.',
    ],
    result: 'A modular component library that cut frontend build time.',
    stack: ['React', 'TypeScript', 'SQL', 'REST APIs', 'Auth'],
  },
  {
    id: 'stayin',
    cat: 'Full-stack',
    when: '2024',
    title: 'StayIn.com',
    desc: 'Airbnb-style booking platform with a concurrency-safe availability engine — no double bookings.',
    out: '99% success · 200+ tests',
    tags: ['Node', 'Express', 'MongoDB', 'JWT'],
    c1: '#6B2F1E',
    c2: '#33150C',
    filter: 'Projects',
    fit: 'Booking, scheduling or marketplace products',
    problem: 'Booking apps fail in the worst way: two guests, one room, the same night.',
    points: [
      'Concurrency-safe availability engine with transaction checks against race conditions.',
      'Listings, search, bookings and user dashboards at ~90% feature parity with Airbnb.',
      'MVC architecture so each part can change without breaking the rest.',
    ],
    result: '99% successful bookings across 200+ tests.',
    stack: ['Node.js', 'Express', 'MongoDB', 'JWT', 'REST APIs'],
    link: { label: 'GitHub', url: `${GH}/stayin` },
  },
  {
    id: 'hostel',
    cat: 'Internal tool',
    when: '2024',
    title: 'Hostel Complaint System',
    desc: 'Complaints tracked from Pending to Resolved, with separate student and admin access.',
    out: '3-stage lifecycle · role-based',
    tags: ['Node', 'Express', 'MongoDB'],
    c1: '#4A4A22',
    c2: '#232310',
    filter: 'Projects',
    fit: 'Internal tools, ticketing & admin dashboards',
    problem: 'Hostel complaints lived in notebooks and chats — nothing was tracked, nothing got closed.',
    points: [
      'Role-based access for students and administrators with secure sessions.',
      'Complaint lifecycle tracking: Pending → In-Progress → Resolved.',
      'Admin dashboard to review complaints, view photos, add remarks and resolve.',
    ],
    result: 'Every complaint visible and tracked until it’s resolved.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Sessions'],
    link: { label: 'GitHub', url: GH },
  },
  {
    id: 'ieee',
    cat: 'Leadership',
    when: 'Dec 23 – now',
    title: 'IEEE NSUT',
    desc: 'Joint Secretary. Coordinated TENSYMP’24 and ran Web Dev & DSA bootcamps.',
    out: '40+ people led',
    tags: ['Leadership', 'Events', 'Mentoring'],
    c1: '#4B2450',
    c2: '#231026',
    filter: 'Experience',
    fit: 'Clients who value clear communication & coordination',
    problem: 'A 40+ person student team running an Asia-Pacific research conference on volunteer time.',
    points: [
      'Coordinated TENSYMP’24 across teams, improving communication and execution.',
      'Ran Web Development and DSA bootcamps, mentoring students through projects.',
      'Streamlined workflows and supported junior contributors.',
    ],
    result: 'Conference delivered; students trained through bootcamps.',
    stack: ['Leadership', 'Mentoring', 'Event ops'],
  },
  {
    id: 'fraud',
    cat: 'Machine learning',
    when: '2024',
    title: 'Credit Card Fraud Detection',
    desc: 'Classifier trained on 37,721 balanced transactions across 30 features.',
    out: '98.32% test accuracy',
    tags: ['Python', 'scikit-learn', 'Pandas'],
    c1: '#28414F',
    c2: '#121F27',
    filter: 'Projects',
    fit: 'Classification, risk scoring & data pipelines',
    problem: 'Fraud is rare — a naive model can look 99% “accurate” and still miss every fraud.',
    points: [
      'Balanced a heavily skewed dataset with undersampling, guided by EDA.',
      'Trained on 37,721 transactions across 30 predictive features.',
      'End-to-end: raw data to real-time prediction.',
    ],
    result: '98.32% test accuracy (97.48% train) — no overfitting.',
    stack: ['Python', 'scikit-learn', 'Pandas', 'NumPy'],
    link: { label: 'GitHub', url: `${GH}/credit-card-fraud-detection` },
  },
  {
    id: 'ecommerce',
    cat: 'Performance',
    when: '2024',
    title: 'E-Commerce Platform',
    desc: 'Schema redesign with normalization and indexing, plus live cart and wishlist analytics.',
    out: '20% lower query latency',
    tags: ['Node', 'Express', 'MongoDB'],
    c1: '#6A4A16',
    c2: '#33230A',
    filter: 'Projects',
    fit: 'Speeding up an existing app or database',
    problem: 'Slow queries were making a growing store feel sluggish — and shoppers leave slow stores.',
    points: [
      'Redesigned the schema with normalization and targeted indexes.',
      'Restructured queries for the hottest paths.',
      'Real-time cart & wishlist activity logging for retention analysis.',
    ],
    result: '20% lower query latency.',
    stack: ['Node.js', 'Express', 'MongoDB'],
    link: { label: 'GitHub', url: `${GH}/ecommerce-platform` },
  },
  {
    id: 'hackathon',
    cat: 'Award',
    when: 'Winner',
    title: '24-Hour Hackathon',
    desc: 'Full-stack AI chatbot for a coffee shop — browse, get recommendations, chat to order.',
    out: '1st place in 24 hours',
    tags: ['LLM', 'React', 'Node'],
    c1: '#5E1B2A',
    c2: '#2D0C14',
    filter: 'Awards',
    fit: 'AI chatbots & assistants for your business',
    problem: 'A coffee shop wanted customers to discover and order products just by chatting.',
    points: [
      'Full-stack chatbot built from zero in 24 hours.',
      'Product browsing, personalised recommendations and a conversational assistant.',
      'Demo-ready UI that judges could use live.',
    ],
    result: 'Won the 24-hour hackathon.',
    stack: ['LLM', 'React', 'Node.js'],
    link: { label: 'GitHub', url: `${GH}/ai-portfolio-chatbot` },
  },
];

export const FILTERS: Filter[] = ['About', 'Projects', 'Experience', 'Awards'];

export const STATS = [
  { value: '8', label: 'Shipped builds & roles' },
  { value: '20%', label: 'Faster DB queries' },
  { value: '98.3%', label: 'ML model accuracy' },
  { value: '#1', label: '24-hour hackathon' },
];

export const SERVICES = [
  {
    title: 'AI features & RAG',
    body: 'Chat with your docs, semantic search, AI assistants and LLM integrations — grounded in your data, not hallucinations.',
    time: 'Typical: 2–4 weeks',
    proof: 'Proof: Industrial Knowledge AI',
    tint: 'rgba(31,74,71,.6)',
  },
  {
    title: 'Full-stack web apps & MVPs',
    body: 'React / Next.js front-ends on Node or Python back-ends — auth, dashboards, booking flows, admin panels.',
    time: 'Typical: 4–8 weeks',
    proof: 'Proof: StayIn.com, RealityScale',
    tint: 'rgba(107,47,30,.6)',
  },
  {
    title: 'Backend & database tune-ups',
    body: 'Schema design, indexing, API clean-ups and performance work on an app you already have.',
    time: 'Typical: 1–2 weeks',
    proof: 'Proof: 20% faster queries',
    tint: 'rgba(106,74,22,.6)',
  },
];

export const PROCESS = [
  { title: 'Free 20-min call', body: 'You tell me the problem. I tell you honestly if I’m the right fit.' },
  { title: 'Fixed-scope quote', body: 'Within 48 hours: scope, timeline and a fixed price — no open-ended hourly surprises.' },
  { title: 'Weekly demos', body: 'A working build every week on a staging link, plus a short written update.' },
  { title: 'Launch & handover', body: 'Deployed, documented, repo transferred — and two weeks of free fixes after launch.' },
];

export const TOOLKIT = [
  { group: 'Frontend', list: 'React · Next.js · TypeScript · Tailwind' },
  { group: 'Backend', list: 'Node.js · Express · Python · FastAPI · REST' },
  { group: 'Data & AI', list: 'PostgreSQL · MongoDB · RAG · LLM APIs · Neo4j · ChromaDB' },
  { group: 'Shipping', list: 'Git · GitHub Actions · CI/CD · Vercel' },
];

export const AVAILABILITY = {
  badge: 'Available for new projects · overlaps US hours',
  short: 'Available for new projects',
  hours: 'New Delhi · IST (UTC+5:30) · Available 8am–1pm ET for calls',
  reply: 'I reply within 24 hours.',
};

export const PROJECT_TYPES = [
  'AI feature / RAG / chatbot',
  'Full-stack web app or MVP',
  'Backend or database performance',
  'Joining my team (contract / internship)',
  'Something else',
];

export const BUDGETS = ['Under $1k', '$1k – $3k', '$3k – $10k', '$10k+', 'Not sure yet'];

/** Sections of the list view, used by the nav on the intro and list pages. */
export const SECTIONS = [
  { id: 'work-list', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
];

export const pad2 = (n: number) => String(n).padStart(2, '0');
