export interface PathStep {
  moduleId: string;
  /** Exact topic titles to highlight inside the module (resolved safely at runtime). */
  topics: string[];
}
export interface LearningPath {
  id: string;
  title: string;
  description: string;
  audience: string;
  steps: PathStep[];
}

export const learningPaths: LearningPath[] = [
  {
    id: 'frontend', title: 'Frontend Developer Path', audience: 'Beginner to job-ready',
    description: 'Build everything users see: structure, style, interaction and modern component frameworks.',
    steps: [
      { moduleId: 'html', topics: ['Semantic HTML', 'Forms and Input Types', 'Accessibility'] },
      { moduleId: 'css', topics: ['Box Model', 'Flexbox', 'CSS Grid', 'Responsive Design'] },
      { moduleId: 'javascript', topics: ['Functions', 'DOM Manipulation', 'Promises', 'Fetch API'] },
      { moduleId: 'typescript', topics: ['Interfaces', 'Generics'] },
      { moduleId: 'react', topics: ['Components', 'useState', 'useEffect', 'React Router'] },
      { moduleId: 'git-github', topics: ['Branches', 'Pull Requests'] },
      { moduleId: 'deployment', topics: ['Vercel', 'Production Builds'] },
    ],
  },
  {
    id: 'backend', title: 'Backend Developer Path', audience: 'Comfortable with JavaScript',
    description: 'Design, build and secure server-side applications, APIs and databases.',
    steps: [
      { moduleId: 'nodejs', topics: ['Node.js Architecture', 'File System', 'Streams'] },
      { moduleId: 'expressjs', topics: ['Routing', 'Middleware', 'API Validation'] },
      { moduleId: 'databases', topics: ['CRUD Operations', 'Joins', 'Transactions'] },
      { moduleId: 'rest-apis', topics: ['HTTP Methods', 'Status Codes', 'Pagination'] },
      { moduleId: 'authentication', topics: ['JWT', 'Password Hashing', 'Role-Based Access Control'] },
      { moduleId: 'web-security', topics: ['SQL Injection Prevention', 'Input Validation'] },
      { moduleId: 'system-design', topics: ['Caching', 'Load Balancing'] },
    ],
  },
  {
    id: 'fullstack', title: 'Full Stack Developer Path', audience: 'The complete journey',
    description: 'Combine frontend and backend skills to build and ship complete products.',
    steps: [
      { moduleId: 'html', topics: ['HTML Document Structure', 'Semantic HTML'] },
      { moduleId: 'css', topics: ['Flexbox', 'CSS Grid'] },
      { moduleId: 'javascript', topics: ['Async/Await', 'Event Loop'] },
      { moduleId: 'react', topics: ['Components', 'Custom Hooks'] },
      { moduleId: 'nodejs', topics: ['Introduction to Node.js', 'Modules in Node.js'] },
      { moduleId: 'expressjs', topics: ['Routing', 'REST API Development in Express'] },
      { moduleId: 'databases', topics: ['Introduction to MongoDB', 'Introduction to SQL'] },
      { moduleId: 'authentication', topics: ['Sessions', 'JWT'] },
      { moduleId: 'deployment', topics: ['CI/CD Introduction', 'Render'] },
    ],
  },
  {
    id: 'react', title: 'React Developer Path', audience: 'Know JavaScript basics',
    description: 'Go deep on React, its ecosystem and TypeScript, up to production frameworks.',
    steps: [
      { moduleId: 'javascript', topics: ['Destructuring', 'Spread and Rest Operators', 'Modules'] },
      { moduleId: 'typescript', topics: ['TypeScript with React', 'Utility Types'] },
      { moduleId: 'react', topics: ['JSX', 'Props', 'useEffect', 'useContext', 'Custom Hooks', 'Performance Optimization'] },
      { moduleId: 'nextjs', topics: ['App Router', 'Server Components', 'Client Components', 'Data Fetching'] },
    ],
  },
  {
    id: 'node', title: 'Node.js Backend Developer Path', audience: 'Server-side JavaScript',
    description: 'Master the Node.js runtime, then build and operate production-grade APIs.',
    steps: [
      { moduleId: 'nodejs', topics: ['Event Loop in Node.js', 'Async Programming in Node.js', 'Error Handling in Node.js'] },
      { moduleId: 'expressjs', topics: ['Middleware', 'Error Handling Middleware', 'Express Best Practices'] },
      { moduleId: 'databases', topics: ['MongoDB with Node.js', 'Mongoose'] },
      { moduleId: 'authentication', topics: ['Bcrypt', 'Refresh Tokens'] },
      { moduleId: 'deployment', topics: ['Environment Configuration', 'Monitoring Basics'] },
    ],
  },
  {
    id: 'modern-js', title: 'Modern JavaScript Path', audience: 'Level up your JavaScript',
    description: 'Learn the modern language features and the mechanics behind them.',
    steps: [
      { moduleId: 'javascript', topics: ['Variables', 'Arrow Functions', 'Array Methods', 'Destructuring', 'Closures', 'Promises', 'Async/Await', 'Modules', 'Event Loop', 'Memory Management'] },
      { moduleId: 'typescript', topics: ['Introduction to TypeScript', 'Type Narrowing'] },
    ],
  },
  {
    id: 'interview', title: 'Web Developer Interview Preparation', audience: 'Prepare for interviews',
    description: 'Review the concepts interviewers ask about most, across the whole stack.',
    steps: [
      { moduleId: 'javascript', topics: ['Closures', 'Hoisting', 'Event Loop', 'Promises', 'Scope'] },
      { moduleId: 'css', topics: ['Specificity', 'Box Model', 'Positioning'] },
      { moduleId: 'react', topics: ['useEffect', 'Lists and Keys', 'Performance Optimization'] },
      { moduleId: 'rest-apis', topics: ['HTTP Methods', 'Status Codes'] },
      { moduleId: 'databases', topics: ['Joins', 'SQL Indexes', 'Normalization'] },
      { moduleId: 'web-security', topics: ['XSS', 'CSRF', 'SQL Injection Prevention'] },
      { moduleId: 'system-design', topics: ['Basic URL Shortener Design', 'Caching'] },
    ],
  },
];
