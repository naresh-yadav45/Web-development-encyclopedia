export interface Resource { title: string; description: string; url: string; category: string }

export const resources: Resource[] = [
  { category: 'Frontend', title: 'MDN Web Docs', description: 'The reference for HTML, CSS, JavaScript and Web APIs.', url: 'https://developer.mozilla.org/' },
  { category: 'Frontend', title: 'web.dev', description: 'Guides on performance, accessibility and modern web practices.', url: 'https://web.dev/' },
  { category: 'Frontend', title: 'React Documentation', description: 'The official React learning guide and API reference.', url: 'https://react.dev/' },
  { category: 'Frontend', title: 'TypeScript Handbook', description: 'Official documentation for the TypeScript language.', url: 'https://www.typescriptlang.org/docs/' },
  { category: 'Frontend', title: 'Next.js Documentation', description: 'Official docs for the App Router and Next.js features.', url: 'https://nextjs.org/docs' },
  { category: 'Frontend', title: 'Can I use', description: 'Browser support tables for web platform features.', url: 'https://caniuse.com/' },
  { category: 'Backend', title: 'Node.js Documentation', description: 'API reference and guides for the Node.js runtime.', url: 'https://nodejs.org/docs/latest/api/' },
  { category: 'Backend', title: 'Express Guide', description: 'Routing, middleware and production guidance for Express.', url: 'https://expressjs.com/' },
  { category: 'Backend', title: 'MongoDB Manual', description: 'Official MongoDB documentation and tutorials.', url: 'https://www.mongodb.com/docs/manual/' },
  { category: 'Backend', title: 'PostgreSQL Documentation', description: 'Thorough reference for SQL in PostgreSQL.', url: 'https://www.postgresql.org/docs/' },
  { category: 'Tools', title: 'Pro Git Book', description: 'Free book covering Git from basics to internals.', url: 'https://git-scm.com/book' },
  { category: 'Tools', title: 'GitHub Docs', description: 'Guides for repositories, pull requests and Actions.', url: 'https://docs.github.com/' },
  { category: 'Security', title: 'OWASP Top 10', description: 'Awareness document for critical web application risks.', url: 'https://owasp.org/www-project-top-ten/' },
  { category: 'Security', title: 'OWASP Cheat Sheet Series', description: 'Concise secure coding guidance by topic.', url: 'https://cheatsheetseries.owasp.org/' },
];
