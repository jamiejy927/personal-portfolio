import cozyCafeShot from '../assets/projects/cozy-cafe.jpg';
import avancadoShot from '../assets/projects/avancado.jpg';
import sessioShot from '../assets/projects/sessio.jpg';
import trimTeamShot from '../assets/projects/trim-team.jpg';

export interface Project {
  title: string;
  domain: string;
  tone: 'sand' | 'sky' | 'sage' | 'lilac' | 'stone';
  cover?: string;
  kind: string;
  context: string;
  summary: string;
  points: string[];
  stack: string[];
  links?: { label: string; href: string }[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  place: string;
  summary: string;
  projects?: Project[];
}

export const CONTACT: {
  email: string;
  location: string;
  github: string;
  linkedin: string;
  phone: string;
  resume: string;
} = {
  email: 'jamiejy927@gmail.com',
  location: 'Vancouver, BC',
  github: 'https://github.com/jamiejy927',
  linkedin: 'https://www.linkedin.com/in/eunjeong-yang/',
  phone: '+1 (604) 735 5365',
  resume: '/Eunjeong-Yang-Resume.pdf',
};

export const CLIENT_PROJECTS: Project[] = [
  {
    title: 'Benepia · Vacation Shop',
    domain: 'Travel',
    tone: 'sand',
    kind: 'Hotel booking & reservation',
    context: 'Client: Tidesquare (Benepia, SK) · Nov 2023 – Nov 2024',
    summary:
      'A hotel booking service delivered as two branded sites running on a single codebase. I built the booking experience end to end.',
    points: [
      'Delivered the full booking journey: listings, hotel details, booking flow, reservation history and cancellation.',
      'Worked within a layered, multi-module Spring Boot architecture that serves two branded sites from one codebase.',
    ],
    stack: ['Java', 'Spring Boot', 'JPA', 'MySQL', 'Redis', 'AWS'],
  },
  {
    title: 'T Membership',
    domain: 'Travel',
    tone: 'sky',
    kind: 'Global travel partnership platform',
    context: 'Client: Tidesquare (SK Telecom) · Jan 2023 – Jun 2024',
    summary:
      'A travel partnership platform for a membership program. My work here later became the foundation for travel features in Benepia.',
    points: [
      'Implemented the hotel detail page by integrating external hotel information APIs.',
      'Built travel features that were later extended and reused in the Benepia / Vacation Shop service.',
    ],
    stack: ['Java', 'Spring Boot', 'JPA', 'MySQL', 'Redis', 'AWS'],
  },
  {
    title: 'Senior Healthcare Platform',
    domain: 'Healthcare',
    tone: 'sage',
    kind: 'Community voting for residents',
    context: 'Client: Lotte Innovate · Jun 2024 – Sep 2024',
    summary:
      'A healthcare community platform for seniors. I owned the resident voting feature from the list page to vote completion.',
    points: [
      'Built resident voting end to end: lists, details, option selection, vote submission and completion.',
      'Added likes and view-count updates for voting posts.',
      'Built a WebClient-based service layer for internal REST APIs with validation, error handling and logging.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'WebClient', 'JavaScript', 'jQuery'],
  },
];

export const TEAM_PROJECTS: Project[] = [
  {
    title: 'Avancado',
    domain: 'Pet community',
    tone: 'sage',
    cover: avancadoShot,
    kind: 'Pet care & community platform',
    context: 'Team of 4 · Term project · Oct – Dec 2026',
    summary:
      'A Vancouver pet community: neighbours share their pets, find a trusted sitter nearby and help bring lost pets home.',
    points: [
      'Built the end-to-end sitter-matching marketplace: request posting, applications, owner selection, cancellation, completion, reviews and in-app chat.',
      'Extended the Prisma data model so one sitter request can cover multiple pets.',
      'Built the pet-friendly places map with Leaflet and geolocation, DB-backed places and categories, place reports and admin tools.',
    ],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Supabase', 'Leaflet'],
    links: [{ label: 'Live', href: 'https://avancado-delta.vercel.app/' }],
  },
  {
    title: 'Sessio',
    domain: 'Events',
    tone: 'lilac',
    cover: sessioShot,
    kind: 'Workshop & event registration app',
    context: 'Team of 6 · Sep 2026',
    summary:
      'An event platform that replaces spreadsheets and emails: users book workshops in one click, admins manage sessions and attendees.',
    points: [
      'Built admin user management end to end: CRUD APIs with role-based separation, live search and the admin users UI.',
      'Added a self-deletion guard and bcrypt password hashing for admin accounts.',
    ],
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'Mongoose', 'Zod', 'Tailwind CSS'],
    links: [{ label: 'Live', href: 'https://sessio-two-khaki.vercel.app/' }],
  },
  {
    title: 'Trim Team',
    domain: 'Booking',
    tone: 'sage',
    cover: trimTeamShot,
    kind: 'Lawn-care booking app',
    context: 'Team project · Aug 2026',
    summary: 'Customers book lawn care in three steps; staff manage the schedule from an admin view.',
    points: [
      'Built the 3-step booking flow with a calendar that blocks booked and conflicting slots (full-day vs. half-day rules).',
      'Prevented double-booking with client- and server-side validation (Next.js Server Actions); shipped through pull requests and code review.',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    links: [{ label: 'Live', href: 'https://trim-team.vercel.app/' }],
  },
];

export const PERSONAL_PROJECTS: Project[] = [
  {
    title: 'Cozy Cafe',
    domain: 'React app',
    tone: 'lilac',
    cover: cozyCafeShot,
    kind: 'Cafe ordering web app',
    context: 'Personal project · 2026',
    summary:
      'A cafe ordering app with a paginated menu, category filters, favourites and a cart that persists between visits.',
    points: [
      'Built seven client-side routes with React Router, including item detail pages (/items/:id), checkout and a 404 page.',
      'Shared cart and favourites state through React Context, persisted to localStorage.',
    ],
    stack: ['React', 'TypeScript', 'React Router', 'Context API', 'Vite', 'Netlify'],
    links: [
      { label: 'Live', href: 'https://welcometocozycafe.netlify.app/' },
      { label: 'GitHub', href: 'https://github.com/jamiejy927/cozy-cafe' },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Nov 2022 — May 2025',
    role: 'Software Developer',
    org: 'ETRIBE',
    place: 'Seoul, Korea',
    summary:
      'Full-stack developer at a digital agency, building and maintaining client web services end to end. Worked closely with UI/UX designers and planners to turn requirements and designs into working features.',
    projects: CLIENT_PROJECTS,
  },
  {
    period: 'Mar 2026 — Present',
    role: 'Barista',
    org: 'Starbucks',
    place: 'Vancouver, BC',
    summary:
      'Deliver fast, accurate service and communicate clearly in a high-volume, multicultural team.',
  },
];

export const EDUCATION: ExperienceItem[] = [
  {
    period: 'Jan 2026 — Present',
    role: 'Diploma, Web Development',
    org: 'Cornerstone International Community College',
    place: 'Vancouver, BC',
    summary: 'Coursework completed Dec 2026.',
  },
  {
    period: 'Mar 2019 — Feb 2022',
    role: 'Associate Degree, Photography',
    org: 'Seoul Institute of the Arts',
    place: 'South Korea',
    summary: '',
  },
  {
    period: '2014 — Feb 2019',
    role: "Bachelor's Degree, International Trade",
    org: 'Namseoul University',
    place: 'South Korea',
    summary: '',
  },
];

export const HIGHLIGHTS: { value: string; label: string }[] = [
  { value: '2.5+', label: 'Years building production web apps' },
  { value: '3', label: 'Client platforms shipped (SK, Lotte, SK Telecom)' },
  { value: '3', label: 'Team projects live on Vercel' },
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Astro', 'jQuery'] },
  { group: 'Backend', items: ['Spring Boot', 'Spring Security', 'JPA', 'MyBatis', 'Node.js', 'Express', 'Socket.io', 'REST APIs'] },
  { group: 'Data', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle', 'Redis', 'Prisma', 'Supabase'] },
  { group: 'Cloud & tools', items: ['AWS (S3, EC2)', 'Vercel', 'Netlify', 'Jenkins', 'Git', 'Swagger'] },
];
