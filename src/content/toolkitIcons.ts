import {
  siApachemaven,
  siAstro,
  siCss,
  siExpress,
  siGit,
  siHtml5,
  siJavascript,
  siJenkins,
  siJquery,
  siMongodb,
  siMysql,
  siNetlify,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPrisma,
  siReact,
  siRedis,
  siSocketdotio,
  siSpring,
  siSpringboot,
  siSpringsecurity,
  siSupabase,
  siSwagger,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
} from 'simple-icons';

export interface ToolIcon {
  path: string;
  kind: 'fill' | 'stroke';
}

const brand = (icon: { path: string }): ToolIcon => ({ path: icon.path, kind: 'fill' });
const outline = (path: string): ToolIcon => ({ path, kind: 'stroke' });

const CLOUD = outline('M7 18h10.5a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.3 9.2 4.5 4.5 0 0 0 7 18z');
const DATABASE = outline(
  'M4 6c0-1.66 3.58-3 8-3s8 1.34 8 3-3.58 3-8 3-8-1.34-8-3zm0 0v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3',
);
const TABLE = outline('M3 5h18v14H3zM3 10h18M3 15h18M9 5v14');
const NODES = outline('M6 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zm17-6.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zm0 13a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM5.8 10.9l12.4-4.3M5.8 13.1l12.4 4.3');
const EXCHANGE = outline('M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4');

export const TOOL_ICONS: Record<string, ToolIcon> = {
  Java: brand(siOpenjdk),
  JavaScript: brand(siJavascript),
  TypeScript: brand(siTypescript),
  HTML: brand(siHtml5),
  CSS: brand(siCss),
  React: brand(siReact),
  'Next.js': brand(siNextdotjs),
  Vite: brand(siVite),
  'Tailwind CSS': brand(siTailwindcss),
  jQuery: brand(siJquery),
  'Spring Boot': brand(siSpringboot),
  'Spring Security': brand(siSpringsecurity),
  'Spring Web': brand(siSpring),
  JPA: DATABASE,
  MyBatis: TABLE,
  'REST APIs': NODES,
  WebClient: EXCHANGE,
  MySQL: brand(siMysql),
  PostgreSQL: brand(siPostgresql),
  Oracle: DATABASE,
  Redis: brand(siRedis),
  Prisma: brand(siPrisma),
  'AWS (S3, EC2)': CLOUD,
  Jenkins: brand(siJenkins),
  Maven: brand(siApachemaven),
  Git: brand(siGit),
  Swagger: brand(siSwagger),
  Astro: brand(siAstro),
  'Node.js': brand(siNodedotjs),
  Express: brand(siExpress),
  'Socket.io': brand(siSocketdotio),
  MongoDB: brand(siMongodb),
  Supabase: brand(siSupabase),
  Vercel: brand(siVercel),
  Netlify: brand(siNetlify),
};
