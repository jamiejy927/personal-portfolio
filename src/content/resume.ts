import cozyCafeShot from '../assets/projects/cozy-cafe.jpg';
import pastLivesShot from '../assets/projects/past-lives.jpg';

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
}

export const CONTACT: {
  email: string;
  location: string;
  github: string;
  linkedin: string;
  resume: string;
} = {
  email: 'jamiejy927@gmail.com',
  location: 'Vancouver, BC',
  github: 'https://github.com/jamiejy927',
  linkedin: 'https://www.linkedin.com/in/eunjeong-yang-9248a33a8/',
  resume: '',
};

export const CLIENT_PROJECTS: Project[] = [
  {
    title: 'Benepia · Vacation Shop',
    domain: 'Travel',
    tone: 'sand',
    kind: 'Hotel booking & reservation',
    context: 'Web agency · Client project',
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
    context: 'Web agency · Client project',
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
    context: 'Web agency · Client project',
    summary:
      'A healthcare community platform for seniors. I owned the resident voting feature from the list page to vote completion.',
    points: [
      'Built resident voting end to end: lists, details, option selection, vote submission and completion.',
      'Added likes and view-count updates for voting posts.',
      'Built a WebClient-based service layer for internal REST APIs with validation, error handling and logging.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'WebClient', 'JavaScript', 'jQuery'],
  },
  {
    title: 'ThunderJob',
    domain: 'Recruitment',
    tone: 'lilac',
    kind: 'Recruitment platform',
    context: 'Web agency · Client project',
    summary: 'A recruitment platform connecting employers and applicants. I worked on the backend APIs and business logic.',
    points: [
      'Engineered backend APIs and business logic for the recruitment flow.',
      'Implemented applicant features, including retrieving and updating applicant information.',
    ],
    stack: ['Java 17', 'Spring Boot 3', 'Spring Security', 'MyBatis', 'MySQL', 'Swagger'],
  },
];

export const PERSONAL_PROJECTS: Project[] = [
  {
    title: 'Cozy Cafe',
    domain: 'React app',
    tone: 'sky',
    cover: cozyCafeShot,
    kind: 'Cafe ordering web app',
    context: 'School final project · 2026',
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
  {
    title: 'Past Lives',
    domain: 'Website',
    tone: 'stone',
    cover: pastLivesShot,
    kind: 'Film-inspired website',
    context: 'School project',
    summary: 'A website inspired by the film Past Lives, focusing on layout and visual storytelling.',
    points: [
      'Three-page static site (home, plot, information) with a shared header and navigation.',
      'Hand-written semantic HTML and CSS with a restrained, editorial layout built around the film posters.',
    ],
    stack: ['HTML', 'CSS', 'Netlify'],
    links: [
      { label: 'Live', href: 'https://past-lives-website.netlify.app/' },
      { label: 'GitHub', href: 'https://github.com/jamiejy927/past-lives-website' },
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
  },
  {
    period: 'Mar 2026 — Nov 2026',
    role: 'Barista',
    org: 'Starbucks',
    place: 'Vancouver, BC',
    summary:
      'Customer service and daily store operations in a fast-paced, multicultural team. Known for reliability and owning my tasks.',
  },
];

export const EDUCATION: ExperienceItem[] = [
  {
    period: '2026 — Present',
    role: 'Diploma, Web Development',
    org: 'Cornerstone International Community College',
    place: 'Vancouver, BC',
    summary: '',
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
  { value: '4', label: 'Client platforms shipped at a web agency' },
  { value: 'Java · Spring', label: 'Backend APIs & business logic' },
  { value: 'React · TS', label: 'Frontend interfaces' },
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'jQuery'] },
  { group: 'Backend', items: ['Spring Boot', 'Spring Security', 'Spring Web', 'JPA', 'MyBatis', 'REST APIs', 'WebClient'] },
  { group: 'Data', items: ['MySQL', 'PostgreSQL', 'Oracle', 'Redis', 'Prisma'] },
  { group: 'Cloud & tools', items: ['AWS (S3, EC2)', 'Jenkins', 'Maven', 'Git', 'Swagger'] },
];
