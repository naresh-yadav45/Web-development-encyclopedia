# Web Development Encyclopedia

An interactive learning platform for modern web development. It covers 15 technology modules (HTML, CSS, JavaScript, TypeScript, React, Next.js, Node.js, Express, Databases, REST APIs, Authentication, Git & GitHub, Web Security, Deployment and System Design) with structured lessons, runnable code examples, a code playground, quizzes, progress tracking and bookmarks.

Everything runs locally: no API keys, no database, no backend.

## Features

- 15 modules and 274 lessons, each with definition, explanation, syntax, code example, expected output, common mistakes, best practices and key takeaways
- Docs-style layout: header, collapsible sidebar, right-hand "On this page" with reading progress and related concepts
- Global search with Ctrl+K (or Cmd+K), suggestions, keyboard navigation and an empty state
- Syntax-highlighted code with Copy buttons; JavaScript examples can be run in a sandboxed iframe
- Live HTML/CSS previews inside lessons and interactive Flexbox, Grid and React state demos
- Frontend playground (HTML, CSS and JavaScript editors, sandboxed live preview, Run, Reset, templates, responsive widths)
- Lesson completion tracking, per-technology progress dashboard and reset option (localStorage)
- Bookmarks (localStorage)
- Knowledge check quizzes for every module with scoring, explanations and retry
- Learning paths (7), a visual roadmap, a resources page
- Light and dark theme (persisted), responsive layout and mobile drawer navigation

## Tech stack

React 18, TypeScript, Vite, Tailwind CSS 3, React Router DOM 6, Lucide React, react-syntax-highlighter.

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

## Build

```bash
npm run build     # type-checks and creates dist/
npm run preview   # serves the production build locally
```

## Project structure

```
src/
  components/
    layout/      Header, Footer, Sidebar, Layout
    code/        CodeBlock (highlight, copy, run), Preview
    playground/  HTML/CSS/JS playground
    search/      Ctrl+K search modal
    common/      Quiz, Demos, ProgressBar, Icon
  pages/         Home, Explore, ModulePage, TopicPage, QuizPage, Roadmap,
                 LearningPaths, Resources, Bookmarks, Dashboard, PlaygroundPage, NotFound
  data/
    topics/      One typed content file per module
    content.ts   Builds modules and topic slugs from the topic files
    technologies.ts, learningPaths.ts, roadmap.ts, quizzes.ts, resources.ts
  context/       AppContext (theme, progress, bookmarks, quiz scores, search)
  hooks/         useLocalStorage
  utils/         helpers, search
  types/         Shared TypeScript types
```

## Adding a lesson

Add a `t(...)` entry to the module file in `src/data/topics/`. The slug, sidebar entry, search index, roadmap counts and progress tracking update automatically.

## Deployment

`vercel.json` rewrites all routes to `index.html`, so the app works on Vercel as is. For Netlify add a redirect from `/*` to `/index.html` with status 200.
