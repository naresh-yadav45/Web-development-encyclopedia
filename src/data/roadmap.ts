export interface RoadmapStep {
  moduleId: string;
  title: string;
  summary: string;
  stage: 'Foundations' | 'Frontend' | 'Backend' | 'Production';
}

export const roadmap: RoadmapStep[] = [
  { moduleId: 'html', title: 'HTML', stage: 'Foundations', summary: 'Learn elements, forms, semantics and accessibility.' },
  { moduleId: 'css', title: 'CSS', stage: 'Foundations', summary: 'Style pages, master the box model, Flexbox and Grid.' },
  { moduleId: 'javascript', title: 'JavaScript', stage: 'Foundations', summary: 'Learn the language, the DOM, async code and the event loop.' },
  { moduleId: 'typescript', title: 'TypeScript', stage: 'Frontend', summary: 'Add types for safer, self-documenting code.' },
  { moduleId: 'react', title: 'React', stage: 'Frontend', summary: 'Build interactive UIs from components and hooks.' },
  { moduleId: 'nextjs', title: 'Next.js', stage: 'Frontend', summary: 'Add routing, server rendering and full-stack features.' },
  { moduleId: 'nodejs', title: 'Node.js', stage: 'Backend', summary: 'Run JavaScript on the server and understand the runtime.' },
  { moduleId: 'expressjs', title: 'Express.js', stage: 'Backend', summary: 'Build APIs with routing and middleware.' },
  { moduleId: 'databases', title: 'Databases', stage: 'Backend', summary: 'Persist data with MongoDB and SQL.' },
  { moduleId: 'rest-apis', title: 'APIs', stage: 'Backend', summary: 'Design and document REST APIs.' },
  { moduleId: 'authentication', title: 'Authentication', stage: 'Backend', summary: 'Secure users with sessions, JWT and access control.' },
  { moduleId: 'deployment', title: 'Deployment', stage: 'Production', summary: 'Ship your app and keep it healthy.' },
  { moduleId: 'system-design', title: 'System Design', stage: 'Production', summary: 'Scale systems with caching, queues and load balancing.' },
];

export const alongTheWay = [
  { moduleId: 'git-github', title: 'Git & GitHub', summary: 'Start early: use version control from your first project.' },
  { moduleId: 'web-security', title: 'Web Security', summary: 'Learn it alongside backend work, not after it.' },
];
