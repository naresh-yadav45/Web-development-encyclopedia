import type { Level, Module, RawTopic, Topic } from '../types';
import { readingMinutes, slugify } from '../utils/helpers';
import { html } from './topics/html';
import { css } from './topics/css';
import { javascript } from './topics/javascript';
import { typescript } from './topics/typescript';
import { react } from './topics/react';
import { nextjs } from './topics/nextjs';
import { nodejs } from './topics/nodejs';
import { express } from './topics/express';
import { databases } from './topics/databases';
import { rest } from './topics/rest';
import { auth } from './topics/auth';
import { git } from './topics/git';
import { security } from './topics/security';
import { deployment } from './topics/deployment';
import { system } from './topics/system';

interface ModuleDef {
  id: string;
  title: string;
  short: string;
  description: string;
  icon: string;
  level: Level;
  raw: RawTopic[];
}

const defs: ModuleDef[] = [
  { id: 'html', title: 'HTML', short: 'Structure and meaning of web pages', description: 'Learn the markup language every web page is built on: elements, forms, semantics, media, accessibility and SEO.', icon: 'Code2', level: 'Beginner', raw: html },
  { id: 'css', title: 'CSS', short: 'Styling, layout and responsive design', description: 'Style pages with selectors, the box model, Flexbox, Grid, animations, variables and modern CSS features.', icon: 'Palette', level: 'Beginner', raw: css },
  { id: 'javascript', title: 'JavaScript', short: 'The language of the web', description: 'From variables and functions to closures, promises, the event loop and the DOM, with runnable examples.', icon: 'Braces', level: 'Beginner', raw: javascript },
  { id: 'typescript', title: 'TypeScript', short: 'Type-safe JavaScript', description: 'Add static types to JavaScript: interfaces, generics, narrowing, utility types and TypeScript with React.', icon: 'FileType', level: 'Intermediate', raw: typescript },
  { id: 'react', title: 'React.js', short: 'Component-based user interfaces', description: 'Build interactive UIs with components, hooks, state, routing, context and performance techniques.', icon: 'Atom', level: 'Intermediate', raw: react },
  { id: 'nextjs', title: 'Next.js', short: 'The React framework for production', description: 'App Router, server and client components, data fetching, route handlers, server actions and deployment.', icon: 'Triangle', level: 'Intermediate', raw: nextjs },
  { id: 'nodejs', title: 'Node.js', short: 'JavaScript on the server', description: 'Understand the runtime, event loop, modules, file system, streams, buffers and server-side best practices.', icon: 'Server', level: 'Intermediate', raw: nodejs },
  { id: 'expressjs', title: 'Express.js', short: 'Minimal web framework for Node.js', description: 'Build APIs with routing, middleware, validation, CORS, error handling and a clean project structure.', icon: 'Zap', level: 'Intermediate', raw: express },
  { id: 'databases', title: 'Databases', short: 'MongoDB and SQL fundamentals', description: 'Store and query data with MongoDB and Mongoose, and with relational SQL including joins, indexes and transactions.', icon: 'Database', level: 'Intermediate', raw: databases },
  { id: 'rest-apis', title: 'REST APIs', short: 'Design and consume web APIs', description: 'HTTP methods, status codes, headers, REST principles, pagination, rate limiting, versioning and documentation.', icon: 'Plug', level: 'Intermediate', raw: rest },
  { id: 'authentication', title: 'Authentication', short: 'Sessions, JWT, OAuth and access control', description: 'Authentication and authorization with cookies, sessions, JWT, password hashing, OAuth, RBAC and refresh tokens.', icon: 'KeyRound', level: 'Intermediate', raw: auth },
  { id: 'git-github', title: 'Git & GitHub', short: 'Version control and collaboration', description: 'Track changes, branch, merge, rebase, resolve conflicts and collaborate with pull requests.', icon: 'GitBranch', level: 'Beginner', raw: git },
  { id: 'web-security', title: 'Web Security', short: 'Secure coding practices', description: 'Defend against XSS, CSRF and injection, and apply HTTPS, CSP, secure cookies and dependency hygiene.', icon: 'ShieldCheck', level: 'Intermediate', raw: security },
  { id: 'deployment', title: 'Deployment', short: 'Ship and monitor your apps', description: 'Production builds, environment configuration, Vercel, Netlify, Render, DNS, CI/CD and troubleshooting.', icon: 'Rocket', level: 'Beginner', raw: deployment },
  { id: 'system-design', title: 'System Design', short: 'Architecture and scalability basics', description: 'Load balancing, caching, database scaling, queues, availability and worked designs like a URL shortener.', icon: 'Network', level: 'Advanced', raw: system },
];

export const modules: Module[] = defs.map((d) => {
  const seen = new Set<string>();
  const topics: Topic[] = d.raw.map((r) => {
    let id = slugify(r.title);
    while (seen.has(id)) id += '-2';
    seen.add(id);
    return {
      ...r,
      id,
      moduleId: d.id,
      readingMinutes: readingMinutes([r.definition, ...r.explanation, ...r.mistakes, ...r.practices, ...r.takeaways, r.example.code, r.syntax.code]),
    };
  });
  const groups = Array.from(new Set(topics.map((t) => t.group).filter((g): g is string => Boolean(g))));
  return { id: d.id, title: d.title, short: d.short, description: d.description, icon: d.icon, level: d.level, topics, groups };
});

export interface FlatTopic { topic: Topic; module: Module; index: number }

export const flatTopics: FlatTopic[] = modules.flatMap((m) => m.topics.map((topic) => ({ topic, module: m, index: 0 }))).map((f, i) => ({ ...f, index: i }));

export const totalTopics = flatTopics.length;
export const totalExamples = flatTopics.length;

export function getModule(id: string | undefined): Module | undefined {
  return modules.find((m) => m.id === id);
}

export function getTopic(moduleId: string | undefined, topicId: string | undefined): FlatTopic | undefined {
  return flatTopics.find((f) => f.module.id === moduleId && f.topic.id === topicId);
}

export const topicUrl = (moduleId: string, topicId: string) => `/learn/${moduleId}/${topicId}`;
export const moduleUrl = (moduleId: string) => `/learn/${moduleId}`;
export const topicKey = (moduleId: string, topicId: string) => `${moduleId}/${topicId}`;

export function neighbors(moduleId: string, topicId: string) {
  const i = flatTopics.findIndex((f) => f.module.id === moduleId && f.topic.id === topicId);
  return { prev: i > 0 ? flatTopics[i - 1] : undefined, next: i >= 0 && i < flatTopics.length - 1 ? flatTopics[i + 1] : undefined };
}

export function relatedTopics(moduleId: string, topicId: string, count = 4): FlatTopic[] {
  const mod = getModule(moduleId);
  if (!mod) return [];
  const i = mod.topics.findIndex((t) => t.id === topicId);
  const picks = [i - 1, i + 1, i + 2, i - 2, i + 3].filter((n) => n >= 0 && n < mod.topics.length && n !== i);
  return picks.slice(0, count).map((n) => flatTopics.find((f) => f.module.id === moduleId && f.topic.id === mod.topics[n].id)!);
}

/** Lookup by topic title (case-insensitive) inside a module. */
export function findByTitle(moduleId: string, title: string): Topic | undefined {
  return getModule(moduleId)?.topics.find((t) => t.title.toLowerCase() === title.toLowerCase());
}
