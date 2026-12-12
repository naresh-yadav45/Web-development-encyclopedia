import { t } from './helper';
import type { RawTopic } from '../../types';

export const nextjs: RawTopic[] = [
  t('Introduction to Next.js', 'Beginner',
    'Next.js is a React framework that adds routing, server rendering, data fetching, optimization and deployment conventions.',
    ['Next.js builds on React and provides file-based routing, rendering strategies (static, server and client), image and font optimization, and API endpoints in one project.',
     'The modern approach is the App Router in the app directory, which uses React Server Components. The older Pages Router in the pages directory is still supported.'],
    ['bash', `npx create-next-app@latest my-app
cd my-app && npm run dev`],
    ['tsx', `// app/page.tsx
export default function Home() {
  return <h1>Hello from Next.js</h1>;
}`],
    'Visiting / renders the heading, generated on the server and sent as HTML.',
    ['Treating Next.js as just a bundler.', 'Mixing App Router and Pages Router concepts without knowing the difference.'],
    ['Start new projects with the App Router.', 'Read the official docs for the version you use.'],
    ['Next.js is a full React framework.', 'The App Router is the recommended foundation.']),

  t('Next.js vs React', 'Beginner',
    'React is a UI library, while Next.js is a framework built on React that supplies routing, rendering modes and tooling.',
    ['With plain React (for example Vite) you choose a router, a data layer and a deployment approach, and pages render in the browser. Next.js ships these decisions and can render on the server for faster first paint and better SEO.',
     'Choose React alone for client-heavy apps behind a login, and Next.js when you want SEO, server rendering or a full-stack framework.'],
    ['text', `React (Vite)  : library + you pick the rest, client-rendered by default
Next.js       : framework, file routing, SSR/SSG, server components, API routes`],
    ['tsx', `// React + React Router
<Route path="/blog/:slug" element={<Post />} />

// Next.js App Router: the folder is the route
// app/blog/[slug]/page.tsx`],
    'Both produce the same page; Next.js derives the route from the folder structure.',
    ['Choosing Next.js for a tiny widget that needs no server.', 'Assuming server rendering is always faster.'],
    ['Pick based on SEO and data needs.', 'Keep components portable.'],
    ['React is a library, Next.js is a framework.', 'Next.js adds server rendering and routing.']),

  t('Project Structure', 'Beginner',
    'A Next.js App Router project is organized around the app directory, where folders define routes and special files define UI.',
    ['Special files include page.tsx (route UI), layout.tsx (shared wrapper), loading.tsx, error.tsx, not-found.tsx and route.ts (API handler). The public folder serves static assets directly.',
     'Folders prefixed with an underscore are private, parentheses create route groups that do not affect the URL, and src/ is optional.'],
    ['text', `my-app/
├─ app/
│  ├─ layout.tsx      root layout
│  ├─ page.tsx        route "/"
│  ├─ blog/page.tsx   route "/blog"
│  └─ api/hello/route.ts
├─ public/
├─ next.config.mjs
└─ package.json`],
    ['text', `app/(marketing)/about/page.tsx   -> /about  (group name not in URL)
app/dashboard/layout.tsx         -> shared dashboard layout
app/_components/Button.tsx       -> private folder, not routable`],
    'The three paths map to /about, a nested layout for /dashboard, and a non-routable components folder.',
    ['Putting page.tsx files where no route is intended.', 'Mixing pages and app directories carelessly.'],
    ['Use route groups for organization.', 'Colocate components next to routes.'],
    ['Folders define routes.', 'Only page.tsx and route.ts make a segment public.']),

  t('App Router', 'Intermediate',
    'The App Router (app directory, Next.js 13+) is the modern routing system built on React Server Components, nested layouts and streaming.',
    ['Components are Server Components by default. Layouts persist across navigation, loading.tsx creates instant loading states with Suspense, and data is fetched directly in async components.',
     'It replaces the Pages Router features getServerSideProps, getStaticProps and _app.tsx with server components, fetch options and layouts.'],
    ['text', `Pages Router (older)        App Router (current)
pages/index.tsx            app/page.tsx
getServerSideProps         async Server Component + fetch
_app.tsx / _document.tsx   app/layout.tsx
pages/api/*                app/api/*/route.ts`],
    ['tsx', `// app/posts/page.tsx  (App Router, Server Component)
export default async function Posts() {
  const res = await fetch("https://api.example.com/posts");
  const posts: { id: number; title: string }[] = await res.json();
  return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}`],
    'The list is rendered on the server and sent as HTML.',
    ['Using getServerSideProps inside the app directory (not supported).', 'Adding use client everywhere.'],
    ['Keep components on the server unless they need interactivity.', 'Use nested layouts.'],
    ['App Router = app directory + Server Components.', 'Pages Router concepts differ.']),

  t('Pages and Layouts', 'Beginner',
    'A page is the unique UI of a route, while a layout is shared UI that wraps pages and persists across navigation.',
    ['The root layout must contain the html and body tags. Layouts receive children and can be nested, so a dashboard layout wraps all dashboard pages.',
     'State in a layout is preserved when moving between its child pages because the layout does not re-render on navigation.'],
    ['tsx', `// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}`],
    ['tsx', `// app/dashboard/layout.tsx
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <aside>Sidebar</aside>
      <main>{children}</main>
    </div>
  );
}
// app/dashboard/page.tsx
export default function Dashboard() { return <h1>Dashboard</h1>; }`],
    'The dashboard page renders inside the sidebar layout, which stays mounted while navigating between dashboard pages.',
    ['Forgetting html and body in the root layout.', 'Expecting layouts to receive route params that belong to pages only.'],
    ['Put shared navigation in layouts.', 'Keep layouts light.'],
    ['Pages are route UI.', 'Layouts wrap and persist.']),

  t('Navigation', 'Beginner',
    'Next.js navigates with the Link component for declarative links and the useRouter hook for programmatic navigation.',
    ['Link prefetches routes in the viewport and updates the page client-side without a full reload. In Client Components, useRouter from next/navigation offers push, replace, back and refresh.',
     'Do not import useRouter from next/router in the App Router; that is the Pages Router API. usePathname and useSearchParams read the current URL.'],
    ['tsx', `import Link from "next/link";
import { useRouter } from "next/navigation";`],
    ['tsx', `"use client";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

export function Nav() {
  const router = useRouter();
  const pathname = usePathname();
  return (
    <nav>
      <Link href="/blog" aria-current={pathname === "/blog" ? "page" : undefined}>Blog</Link>
      <button onClick={() => router.push("/login")}>Login</button>
    </nav>
  );
}`],
    'Blog is a client-side link that is marked as current on /blog, and the button navigates to /login.',
    ['Using plain anchor tags for internal links.', 'Importing from next/router in the App Router.'],
    ['Prefer Link over router.push for normal navigation.', 'Use usePathname for active styles.'],
    ['Link for declarative navigation.', 'next/navigation hooks are for the App Router.']),

  t('Dynamic Routes', 'Intermediate',
    'Dynamic routes use square brackets in folder names to match variable URL segments, such as app/blog/[slug]/page.tsx.',
    ['The matching segment is passed to the page through params. In recent Next.js versions params is a Promise and must be awaited in async components.',
     'Catch-all segments use [...slug] and optional catch-all uses [[...slug]]. generateStaticParams pre-renders known dynamic paths at build time.'],
    ['text', `app/blog/[slug]/page.tsx        -> /blog/hello
app/docs/[...path]/page.tsx     -> /docs/a/b/c
app/shop/[[...cat]]/page.tsx    -> /shop and /shop/a/b`],
    ['tsx', `// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  return [{ slug: "hello" }, { slug: "world" }];
}
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <h1>Post: {slug}</h1>;
}`],
    'Visiting /blog/hello renders "Post: hello", pre-rendered at build time.',
    ['Reading params synchronously in versions where it is a Promise.', 'Forgetting to handle unknown slugs with notFound().'],
    ['Call notFound() for missing data.', 'Pre-render popular paths.'],
    ['Brackets create dynamic segments.', 'generateStaticParams pre-renders paths.']),

  t('Server Components', 'Intermediate',
    'Server Components render only on the server, can access databases and secrets directly and send zero component JavaScript to the browser.',
    ['In the App Router every component is a Server Component by default. They can be async, fetch data with await and import heavy libraries without increasing the client bundle.',
     'They cannot use state, effects or browser APIs, and they cannot take event handlers. Anything interactive goes into a Client Component.'],
    ['tsx', `// Server Component (default)
export default async function Page() {
  const data = await getData();
  return <pre>{JSON.stringify(data)}</pre>;
}`],
    ['tsx', `import { db } from "@/lib/db";

export default async function Users() {
  const users = await db.user.findMany({ select: { id: true, name: true } });
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}`],
    'The user list is rendered on the server; the browser receives HTML and no database code.',
    ['Using useState or onClick in a Server Component.', 'Passing secrets or full database rows to Client Components.'],
    ['Fetch on the server by default.', 'Send only the data the client needs.'],
    ['Server Components run on the server only.', 'They reduce client JavaScript.']),

  t('Client Components', 'Intermediate',
    'Client Components are marked with "use client" and add interactivity: state, effects, event handlers and browser APIs.',
    ['The "use client" directive at the top of a file marks a boundary: that module and everything it imports run in the browser (they are still pre-rendered on the server for the first load).',
     'Keep client components small and place them at the leaves of the tree. Server Components can be passed to client components as children.'],
    ['tsx', `"use client";
import { useState } from "react";`],
    ['tsx', `"use client";
import { useState } from "react";

export function LikeButton() {
  const [likes, setLikes] = useState(0);
  return <button onClick={() => setLikes(l => l + 1)}>{likes} likes</button>;
}

// used inside a Server Component page:
// <LikeButton />`],
    'The button is interactive in the browser while the rest of the page stays server-rendered.',
    ['Adding use client to the root layout and losing server benefits.', 'Importing server-only code into a client file.'],
    ['Push use client down to the smallest interactive component.', 'Use the server-only package for sensitive modules.'],
    ['use client creates a client boundary.', 'Keep client components small.']),

  t('Data Fetching', 'Intermediate',
    'In the App Router you fetch data inside async Server Components with fetch or a database client, and control caching through options.',
    ['Run independent requests in parallel with Promise.all to avoid waterfalls. Caching and revalidation behavior depends on your Next.js version and configuration, so check the docs for the version you use.',
     'For client-side interactivity after load, use a library such as TanStack Query or SWR from a Client Component.'],
    ['tsx', `const res = await fetch(url, { next: { revalidate: 60 } });
const data = await res.json();`],
    ['tsx', `async function getUser(id: string) {
  const res = await fetch("https://api.example.com/users/" + id);
  if (!res.ok) throw new Error("Failed to load user");
  return res.json();
}
async function getPosts(id: string) {
  const res = await fetch("https://api.example.com/users/" + id + "/posts");
  return res.json();
}
export default async function Profile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [user, posts] = await Promise.all([getUser(id), getPosts(id)]);
  return <h1>{user.name} ({posts.length} posts)</h1>;
}`],
    'Both requests start together and the page renders the user name with their post count.',
    ['Sequential awaits that create request waterfalls.', 'Assuming default caching rules without checking the docs.'],
    ['Fetch in parallel.', 'Handle failures with error.tsx.'],
    ['Fetch inside async Server Components.', 'Parallelize independent requests.']),

  t('Route Handlers', 'Intermediate',
    'Route Handlers define API endpoints in the App Router using route.ts files that export functions named after HTTP methods.',
    ['A route.ts file in app/api/hello exports GET, POST and so on, receiving a Request and returning a Response (often NextResponse.json). They replace API routes of the Pages Router.',
     'A folder cannot contain both page.tsx and route.ts at the same level. Validate input and return proper status codes.'],
    ['ts', `// app/api/hello/route.ts
export async function GET() {
  return Response.json({ message: "Hello" });
}`],
    ['ts', `// app/api/todos/route.ts
import { NextResponse } from "next/server";

const todos = [{ id: 1, title: "Learn Next.js" }];

export async function GET() {
  return NextResponse.json(todos);
}
export async function POST(request: Request) {
  const body = await request.json();
  if (!body.title) return NextResponse.json({ error: "title required" }, { status: 400 });
  return NextResponse.json({ id: todos.length + 1, title: body.title }, { status: 201 });
}`],
    'GET /api/todos returns the list; POST without a title returns 400.',
    ['Putting page.tsx and route.ts in the same folder.', 'Trusting request bodies without validation.'],
    ['Validate input with a schema.', 'Return correct HTTP status codes.'],
    ['route.ts exports HTTP method functions.', 'They replace pages/api.']),

  t('Server Actions', 'Advanced',
    'Server Actions are async functions marked with "use server" that run on the server and can be called from forms or client code.',
    ['Pass a Server Action to a form action prop and it runs on submit, even before JavaScript loads. They are public endpoints in effect, so always validate input and check authorization inside them.',
     'After mutating data, call revalidatePath or revalidateTag to refresh cached UI.'],
    ['tsx', `"use server";
export async function createPost(formData: FormData) { }`],
    ['tsx', `// app/actions.ts
"use server";
import { revalidatePath } from "next/cache";

export async function addTodo(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  if (!title) return;
  // await db.todo.create({ data: { title } });
  revalidatePath("/todos");
}

// app/todos/page.tsx
// <form action={addTodo}><input name="title" /><button>Add</button></form>`],
    'Submitting the form runs addTodo on the server and refreshes the /todos page data.',
    ['Skipping authorization checks inside actions.', 'Trusting form data without validation.'],
    ['Validate and authorize every action.', 'Revalidate affected paths after writes.'],
    ['Server Actions run server code from forms.', 'Treat them like public API endpoints.']),

  t('Loading UI', 'Intermediate',
    'A loading.tsx file next to a page automatically shows an instant fallback while the route segment streams in.',
    ['Next.js wraps the page in a Suspense boundary using loading.tsx, so navigation feels immediate while data loads. For finer control, wrap slow components in your own Suspense boundaries.',
     'Good skeletons match the final layout to avoid layout shift.'],
    ['tsx', `// app/dashboard/loading.tsx
export default function Loading() { return <p>Loading...</p>; }`],
    ['tsx', `import { Suspense } from "react";

async function Stats() {
  const data = await fetch("https://api.example.com/stats").then(r => r.json());
  return <p>Visitors: {data.visitors}</p>;
}
export default function Page() {
  return (
    <>
      <h1>Dashboard</h1>
      <Suspense fallback={<p>Loading stats...</p>}>
        <Stats />
      </Suspense>
    </>
  );
}`],
    'The heading shows immediately and the stats appear when their data arrives.',
    ['Blocking the entire page for one slow query.', 'Skeletons that cause layout shift.'],
    ['Stream slow parts with Suspense.', 'Match skeleton sizes to the content.'],
    ['loading.tsx is an automatic Suspense fallback.', 'Streaming improves perceived speed.']),

  t('Error Handling in Next.js', 'Intermediate',
    'error.tsx defines an error boundary for a route segment, and not-found.tsx handles missing resources.',
    ['error.tsx must be a Client Component and receives error and reset props, so you can offer a retry. Call notFound() from a page to render the closest not-found.tsx.',
     'global-error.tsx handles errors in the root layout. Never display raw error messages containing sensitive details to users.'],
    ['tsx', `"use client";
export default function Error({ error, reset }: { error: Error; reset: () => void }) { }`],
    ['tsx', `// app/blog/error.tsx
"use client";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert">
      <h2>Something went wrong</h2>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
// app/blog/[slug]/page.tsx -> if (!post) notFound();`],
    'A failing blog route shows a friendly message with a retry button instead of crashing the app.',
    ['Making error.tsx a Server Component.', 'Showing stack traces to visitors.'],
    ['Log errors on the server.', 'Offer a way to recover.'],
    ['error.tsx is an error boundary per segment.', 'notFound() triggers not-found.tsx.']),

  t('Metadata and SEO', 'Intermediate',
    'The Metadata API lets you define titles, descriptions and social tags through an exported metadata object or generateMetadata function.',
    ['Export a static metadata object from a layout or page, or an async generateMetadata function for dynamic values. Metadata merges from parent layouts to child pages.',
     'Special files such as sitemap.ts, robots.ts and opengraph-image generate SEO assets.'],
    ['ts', `export const metadata = {
  title: "My Site",
  description: "Description",
};`],
    ['ts', `import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: slug + " | Dev Blog",
    description: "Article about " + slug,
    openGraph: { title: slug, type: "article" },
  };
}`],
    'Each blog page gets a unique title, description and Open Graph tags.',
    ['Using the same title on every page.', 'Using next/head in the App Router.'],
    ['Write unique metadata per page.', 'Add a sitemap and robots file.'],
    ['Metadata API replaces next/head.', 'Metadata merges down the tree.']),

  t('Image Optimization', 'Intermediate',
    'The next/image component serves correctly sized, modern-format, lazy-loaded images and prevents layout shift.',
    ['Provide width and height (or fill) so space is reserved. Next.js generates responsive sizes, converts to formats like WebP or AVIF and lazy loads by default. Remote images must be allowed in next.config.',
     'Use the priority prop for the largest above-the-fold image and always write meaningful alt text.'],
    ['tsx', `import Image from "next/image";
<Image src="/hero.jpg" alt="Hero" width={800} height={400} priority />`],
    ['tsx', `import Image from "next/image";

export function Avatar() {
  return (
    <Image
      src="/avatar.png"
      alt="Profile photo of Asha"
      width={96}
      height={96}
      sizes="96px"
    />
  );
}`],
    'A 96px avatar is served in a modern format at the right size with no layout shift.',
    ['Omitting width and height.', 'Using priority on every image.'],
    ['Provide sizes for responsive images.', 'Use priority only for the main hero image.'],
    ['next/image optimizes size and format.', 'Dimensions prevent layout shift.']),

  t('Environment Variables', 'Beginner',
    'Environment variables store configuration and secrets outside the code, loaded from .env files.',
    ['Variables are available on the server through process.env. Only variables prefixed with NEXT_PUBLIC_ are exposed to the browser, so never put secrets in them.',
     'Use .env.local for local secrets (ignored by git) and set production values in your hosting dashboard. Variables are inlined at build time for client code.'],
    ['bash', `# .env.local
DATABASE_URL=postgres://user:password@localhost/db
NEXT_PUBLIC_SITE_NAME=My Site`],
    ['ts', `// server only
const dbUrl = process.env.DATABASE_URL;

// available in the browser too
const siteName = process.env.NEXT_PUBLIC_SITE_NAME;`],
    'DATABASE_URL is undefined in browser code, while NEXT_PUBLIC_SITE_NAME is available everywhere.',
    ['Prefixing secrets with NEXT_PUBLIC_.', 'Committing .env files to Git.'],
    ['Add .env* to .gitignore.', 'Validate required variables at startup.'],
    ['Only NEXT_PUBLIC_ variables reach the browser.', 'Keep secrets out of git.']),

  t('Deploying Next.js', 'Intermediate',
    'Next.js apps can be deployed to Vercel with zero configuration, to any Node.js host, in Docker or exported as static files.',
    ['Run npm run build to create the production build and npm start to serve it on Node.js. Vercel detects Next.js automatically and handles server rendering, image optimization and edge features.',
     'For fully static sites set output: "export" in next.config. Features that need a server, such as Server Actions or dynamic route handlers, do not work in a static export.'],
    ['bash', `npm run build
npm start`],
    ['js', `// next.config.mjs  (static export)
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
};
export default nextConfig;`],
    'npm run build produces an out/ folder with plain HTML, CSS and JS files that can be hosted anywhere.',
    ['Using server-only features with static export.', 'Forgetting to set environment variables on the host.'],
    ['Run the production build locally before deploying.', 'Set env variables in the hosting dashboard.'],
    ['Build with next build, run with next start.', 'Static export has no server features.']),
];
