
import React from 'react';
import Blank from "./images/blank.jfif"
import Smartstockai from "./images/smartstockai.png"
import Smartdine from "./images/smartdine.png"
import Notesapp from "./images/notes.png"

export const SKILLS: Record<string, any>[] = [
  // ── Web Core ──────────────────────────────────────────────────────────────
  { name: 'HTML5', slug: 'html5' },
  { name: 'CSS3', slug: 'css' },
  { name: 'JavaScript', slug: 'javascript' },
  { name: 'TypeScript', slug: 'typescript' },

  // ── Frontend ──────────────────────────────────────────────────────────────
  { name: 'React', slug: 'react' },
  { name: 'Next.js', slug: 'nextdotjs', invert: true },
  { name: 'Tailwind CSS', slug: 'tailwindcss' },
  { name: 'React Router', slug: 'reactrouter' },
  { name: 'React Native', slug: 'reactnative' },

  // ── Backend ───────────────────────────────────────────────────────────────
  { name: 'Node.js', slug: 'nodedotjs' },
  { name: 'Express', slug: 'express', invert: true },
  { name: 'Docker', slug: 'docker', invert: true },

  // ── Databases / ORM ───────────────────────────────────────────────────────
  { name: 'PostgreSQL', slug: 'postgresql' },
  { name: 'MongoDB', slug: 'mongodb' },
  { name: 'Prisma', slug: 'prisma', invert: true },

  // ── Auth ──────────────────────────────────────────────────────────────────
  { name: 'JWT', slug: 'jsonwebtokens', invert: true },

  // ── Tools / DevOps ────────────────────────────────────────────────────────
  { name: 'Git', slug: 'git' },
  { name: 'GitHub', slug: 'github', invert: true },
  { name: 'Vercel', slug: 'vercel', invert: true },

  // ── No brand icon — inline SVG fallbacks ─────────────────────────────────
  {
    name: 'REST API',
    slug: null,
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth={1.8}
        strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M5 12h14" />
        <path d="M15 8l4 4-4 4" />
        <circle cx="5" cy="12" r="1.5" fill="#60A5FA" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Responsive',
    slug: null,
    svg: (
      /**
       * Desktop monitor + small mobile device shape to represent responsive design.
       * Kept as a single viewBox so it scales correctly inside the 20×20 pill icon.
       */
      <svg viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth={1.8}
        strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        {/* monitor */}
        <rect x="1" y="4" width="16" height="11" rx="2" />
        <line x1="5" y1="20" x2="13" y2="20" />
        <line x1="9" y1="15" x2="9" y2="20" />
        {/* phone */}
        <rect x="19" y="9" width="4" height="7" rx="1" />
      </svg>
    ),
  },
  {
    name: 'Networking',
    slug: null,
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth={1.8}
        strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="4" r="2" />
        <circle cx="4" cy="20" r="2" />
        <circle cx="20" cy="20" r="2" />
        <line x1="12" y1="6" x2="4" y2="18" />
        <line x1="12" y1="6" x2="20" y2="18" />
        <line x1="4" y1="18" x2="20" y2="18" />
      </svg>
    ),
  },
];

export const PROJECTS: Record<string, any>[] = [
  {
    id: '1',
    title: 'Smart Stock AI',
    description: 'AI-driven dashboard that analyzes market trends and provides predictive insights for retail investors.',
    tags: ['NEXT.JS', 'NODE.JS', 'OPENAI API', "POSTGRESQL", "TAILWIND", "REACT", "TYPESCRIPT"],
    imageUrl: Smartstockai,
    liveDemo: 'https://smart-stock-ai-ten.vercel.app/',
    source: 'https://github.com/ZyadSaber/smart-stock-ai',
  },
  {
    id: '2',
    title: 'Smart dine and reservation',
    description: 'AI-driven dashboard that analyzes market trends and provides predictive insights for retail investors.',
    tags: ['NEXT.JS', 'NODE.JS', 'OPENAI API', "POSTGRESQL", "TAILWIND", "REACT", "TYPESCRIPT"],
    imageUrl: Smartdine,
    liveDemo: 'https://smart-stock-ai-ten.vercel.app/',
    source: 'https://github.com/ZyadSaber/smart-dine-and-reservation',
  },
  {
    id: '3',
    title: 'Notes App',
    description: 'A minimal productivity tool focused on markdown support and lightning-fast full-text search.',
    tags: ['JAVASCRIPT', 'REACT'],
    imageUrl: Notesapp,
    liveDemo: 'https://notes-app-chi-sand.vercel.app/',
    source: 'https://github.com/ZyadSaber/Notes-app',
  },
  {
    id: '4',
    title: 'Candleleaf Store',
    description: 'A high-performance e-commerce concept featuring complex state management and a seamless checkout experience.',
    tags: ['REACT', 'POSTGRESQL', 'TAILWIND'],
    imageUrl: Blank,
    liveDemo: 'https://candleaf-store-wine.vercel.app/',
    source: 'https://github.com/ZyadSaber/candleaf-store',

  },
  {
    id: '5',
    title: 'Weather App',
    description: 'Real-time weather forecasting using geolocation and interactive maps for global tracking.',
    tags: ['REACT', 'OPENWEATHER'],
    imageUrl: Blank,
    liveDemo: '',
    source: 'https://github.com/ZyadSaber/WeatherApp',
  },
];
