export interface Technology {
  name: string;
  description: string;
  icon: string;
  moduleId: string;
  group?: string;
}

export const technologies: Technology[] = [
  { name: 'HTML', description: 'Structure web pages with semantic, accessible markup.', icon: 'Code2', moduleId: 'html' },
  { name: 'CSS', description: 'Style and lay out interfaces with Flexbox, Grid and modern CSS.', icon: 'Palette', moduleId: 'css' },
  { name: 'JavaScript', description: 'Add behavior with the core language of the web.', icon: 'Braces', moduleId: 'javascript' },
  { name: 'TypeScript', description: 'Catch bugs early with static types.', icon: 'FileType', moduleId: 'typescript' },
  { name: 'React.js', description: 'Build component-based user interfaces with hooks.', icon: 'Atom', moduleId: 'react' },
  { name: 'Next.js', description: 'Full-stack React with the App Router and Server Components.', icon: 'Triangle', moduleId: 'nextjs' },
  { name: 'Node.js', description: 'Run JavaScript on servers with an event-driven runtime.', icon: 'Server', moduleId: 'nodejs' },
  { name: 'Express.js', description: 'Create APIs with routing and middleware.', icon: 'Zap', moduleId: 'expressjs' },
  { name: 'MongoDB', description: 'Model data as documents and query it with Mongoose.', icon: 'Database', moduleId: 'databases', group: 'MongoDB' },
  { name: 'SQL', description: 'Query relational data with joins, indexes and transactions.', icon: 'Database', moduleId: 'databases', group: 'SQL' },
  { name: 'REST APIs', description: 'Design clean HTTP APIs with proper methods and status codes.', icon: 'Plug', moduleId: 'rest-apis' },
  { name: 'Git & GitHub', description: 'Version control, branching and pull request workflows.', icon: 'GitBranch', moduleId: 'git-github' },
];
