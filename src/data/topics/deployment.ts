import { t } from './helper';
import type { RawTopic } from '../../types';

export const deployment: RawTopic[] = [
  t('Production Builds', 'Beginner',
    'A production build compiles, bundles, minifies and optimizes your source code into static or server-ready output for real users.',
    ['Development servers favor fast feedback; production builds favor small, fast, cacheable files. Tools such as Vite and Next.js tree-shake unused code, split bundles, hash filenames for caching and remove development-only warnings.',
     'Always run the production build locally before deploying and preview it, because some bugs appear only in the optimized output.'],
    ['bash', `npm run build
npm run preview`],
    ['text', `dist/
├─ index.html
└─ assets/
   ├─ index-3f9a1c2b.js    hashed, minified bundle
   └─ index-8d41b7ee.css   hashed stylesheet`],
    'The dist folder contains optimized files that can be served by any static host.',
    ['Deploying the dev server.', 'Skipping a local production build test.'],
    ['Build and preview before shipping.', 'Keep an eye on bundle size.'],
    ['Builds optimize for production.', 'Hashed filenames enable long caching.']),

  t('Environment Configuration', 'Beginner',
    'Environment configuration provides different settings for development, staging and production without changing code.',
    ['Follow the twelve-factor idea: store configuration in the environment. Build-time variables (such as VITE_*) are embedded in the client bundle and are public, while server variables stay private on the server.',
     'Document required variables in .env.example, validate them at startup and set production values in the hosting dashboard.'],
    ['bash', `# .env.production (do not put secrets in client variables)
VITE_API_URL=https://api.example.com`],
    ['ts', `// src/config.ts
const apiUrl = import.meta.env.VITE_API_URL;
if (!apiUrl) throw new Error("VITE_API_URL is not set");
export const config = { apiUrl, isProd: import.meta.env.PROD };`],
    'The app uses the API URL from the current environment and fails fast if it is missing.',
    ['Putting secrets in VITE_ or NEXT_PUBLIC_ variables.', 'Forgetting to set variables on the host.'],
    ['Provide .env.example.', 'Fail fast on missing configuration.'],
    ['Config belongs in the environment.', 'Client variables are public.']),

  t('Vercel', 'Beginner',
    'Vercel is a hosting platform optimized for frontend frameworks, with Git-based deployments, preview URLs and serverless functions.',
    ['Import a GitHub repository, confirm the framework preset, build command and output directory, then add environment variables. Every push to the production branch deploys to production, and every pull request gets its own preview URL.',
     'Single-page apps need a rewrite so deep links return index.html; add vercel.json when the framework does not do this automatically.'],
    ['json', `{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}`],
    ['bash', `npm install -g vercel     # optional CLI
vercel                      # preview deployment
vercel --prod               # production deployment`],
    'The CLI prints a unique preview URL, and --prod publishes to your production domain.',
    ['Missing SPA rewrites, so refreshing /dashboard gives 404.', 'Forgetting production environment variables.'],
    ['Use preview deployments to review changes.', 'Set variables per environment.'],
    ['Git push triggers deployments.', 'SPAs need a rewrite to index.html.']),

  t('Netlify', 'Beginner',
    'Netlify is a static hosting and serverless platform that builds and deploys sites from a Git repository with form handling, redirects and functions.',
    ['Configure the build command (npm run build) and publish directory (dist or build) in the UI or in netlify.toml. Redirect rules in netlify.toml or a _redirects file make client-side routing work.',
     'Deploy previews and branch deploys help review changes before release.'],
    ['text', `# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200`],
    ['bash', `npm install -g netlify-cli
netlify deploy            # draft deploy
netlify deploy --prod     # production deploy`],
    'A draft URL is printed first; --prod publishes to the live site.',
    ['Wrong publish directory, producing an empty site.', 'Forgetting the SPA redirect.'],
    ['Keep build settings in netlify.toml.', 'Review draft deploys.'],
    ['Netlify builds from Git.', 'Redirects enable SPA routing.']),

  t('Render', 'Intermediate',
    'Render is a cloud platform for hosting web services, static sites, background workers and managed databases directly from Git.',
    ['A web service runs a long-lived process such as an Express server: set the build command (npm install), start command (node server.js) and the PORT that Render provides. Environment variables and secret files are configured in the dashboard.',
     'Free instances may sleep when idle, so the first request can be slow. Use a health check path so Render knows your service is ready.'],
    ['text', `Service type : Web Service
Build        : npm install
Start        : node server.js
Health check : /health
Env          : NODE_ENV=production, DATABASE_URL=...`],
    ['node', `import express from "express";
const app = express();
app.get("/health", (req, res) => res.json({ status: "ok" }));
const port = process.env.PORT || 3000;
app.listen(port, "0.0.0.0", () => console.log("Listening on " + port));`],
    'Render detects the open port, passes the health check and routes traffic to the service.',
    ['Hard-coding the port.', 'Binding only to localhost.'],
    ['Read PORT from the environment.', 'Add a health endpoint.'],
    ['Render runs servers and static sites.', 'Use the provided PORT.']),

  t('Cloud Hosting Basics', 'Intermediate',
    'Cloud hosting rents computing resources from providers such as AWS, Google Cloud and Azure, ranging from virtual machines to fully managed platforms.',
    ['IaaS gives virtual machines you manage, PaaS runs your code with the platform handling servers (Render, Heroku-style, App Service) and serverless runs functions per request. More managed means less control but less operations work.',
     'Consider cost, scaling needs, regions close to users, backups, monitoring and security responsibilities. Use managed databases when you can.'],
    ['text', `IaaS        : VM, you manage OS and runtime   (EC2, Compute Engine)
PaaS        : you push code, platform runs it  (Render, App Service)
Serverless  : functions run on demand          (Lambda, Cloud Functions)
Static/CDN  : files served from the edge       (Vercel, Netlify, S3 + CDN)`],
    ['bash', `# typical VM setup steps
ssh user@server-ip
sudo apt update && sudo apt install -y nginx
# run the app with a process manager
npm ci --omit=dev && pm2 start server.js`],
    'The app runs on the server behind nginx, restarted automatically by the process manager.',
    ['Exposing databases publicly.', 'Running without backups or monitoring.'],
    ['Start with the most managed option that fits.', 'Set budget alerts.'],
    ['Cloud options trade control against effort.', 'Managed services reduce operations work.']),

  t('Domain and DNS Basics', 'Beginner',
    'A domain name is a human-friendly address, and DNS (Domain Name System) translates it to the IP address or service where the site is hosted.',
    ['Common records: A (name to IPv4), AAAA (IPv6), CNAME (name to another name), TXT (verification, SPF) and MX (mail). Changes can take time to propagate because resolvers cache records for the TTL period.',
     'Use a CNAME for subdomains such as www pointing to your host, and follow your host\'s instructions for the apex (root) domain. HTTPS certificates are issued automatically once DNS points correctly.'],
    ['text', `Type   Name   Value                    Purpose
A      @      203.0.113.10             example.com -> server
CNAME  www    cname.vercel-dns.com.    www.example.com -> host
TXT    @      "v=spf1 include:... ~all" email sender policy
MX     @      mail.example.com.        email delivery`],
    ['bash', `nslookup example.com
dig +short www.example.com
dig TXT example.com`],
    'The commands print the IP addresses and records that DNS currently returns for the domain.',
    ['Changing DNS and expecting instant results.', 'Putting a CNAME at the root where it is not supported.'],
    ['Lower the TTL before migrations.', 'Verify records with dig or nslookup.'],
    ['DNS maps names to addresses.', 'Caching causes propagation delays.']),

  t('CI/CD Introduction', 'Intermediate',
    'CI/CD automates integrating, testing and delivering code: Continuous Integration builds and tests every change, and Continuous Delivery or Deployment releases it.',
    ['A pipeline runs on events such as push or pull request: install dependencies, lint, test, build and deploy. Fast, reliable pipelines catch problems before users do and make releases routine.',
     'Keep secrets in the CI provider\'s secret store, cache dependencies for speed and require green checks before merging.'],
    ['yaml', `# .github/workflows/ci.yml
name: CI
on: { push: { branches: [main] }, pull_request: {} }
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run lint --if-present
      - run: npm test --if-present
      - run: npm run build`],
    ['text', `push -> install -> lint -> test -> build -> deploy (main only)
        any failure stops the pipeline and blocks the merge`],
    'Every pull request shows a pass or fail status for lint, tests and build.',
    ['Skipping tests to deploy faster.', 'Storing secrets in the repository.'],
    ['Keep pipelines fast.', 'Make green checks mandatory.'],
    ['CI tests every change.', 'CD automates releases.']),

  t('Build Errors', 'Intermediate',
    'Build errors stop deployment and usually come from type errors, missing dependencies, wrong paths, missing environment variables or version mismatches.',
    ['Read the first error in the log, not the last, because later errors are often consequences. Reproduce the failure locally with a clean install (rm -rf node_modules && npm ci && npm run build).',
     'Typical causes: case-sensitive file paths on Linux hosts (Header.tsx versus header.tsx), devDependencies unavailable at build time, unsupported Node version and undefined environment variables.'],
    ['bash', `rm -rf node_modules dist
npm ci
npm run build
node --version`],
    ['text', `Error: Cannot find module './components/header'
Cause : file is Header.tsx - Linux paths are case-sensitive
Fix   : import "./components/Header" and rename consistently

Error: Cannot read properties of undefined (reading 'VITE_API_URL')
Fix   : define the variable on the host and rebuild`],
    'A clean local build reproduces the same error the host shows, which makes it fixable.',
    ['Fixing symptoms without reproducing locally.', 'Relying on a Node version that differs from the host.'],
    ['Pin Node in package.json engines or .nvmrc.', 'Keep path casing consistent.'],
    ['Reproduce, read the first error, fix the cause.', 'Case sensitivity is a classic production-only bug.']),

  t('Deployment Troubleshooting', 'Intermediate',
    'Deployment troubleshooting is the process of finding why a deployed app behaves differently from your local one, using logs, configuration checks and incremental isolation.',
    ['Check in order: did the build succeed, did the process start, is it listening on the right port, are environment variables set, can it reach the database, and what do the logs say. For blank pages, open the browser console and network tab.',
     'Common issues: 404 on page refresh (missing SPA rewrite), CORS errors (wrong origin allowed), mixed content (HTTP calls from an HTTPS page) and wrong API base URLs.'],
    ['text', `Blank page          -> browser console: wrong base path or missing env var
404 on refresh      -> add SPA rewrite to index.html
CORS error          -> allow the production origin on the API
Mixed content       -> use https:// API URLs
502/503 errors      -> process crashed or wrong PORT, read server logs
Works locally only  -> compare Node version and environment variables`],
    ['bash', `# read recent logs (platform CLI examples)
vercel logs <deployment-url>
netlify logs:function <name>
# on a VM
pm2 logs --lines 100`],
    'The logs reveal the crash reason, such as a missing variable or a failed database connection.',
    ['Changing many things at once while debugging.', 'Ignoring the server logs.'],
    ['Change one variable at a time.', 'Always check logs first.'],
    ['Work through the deployment checklist.', 'Logs and the browser console reveal most issues.']),

  t('Monitoring Basics', 'Intermediate',
    'Monitoring means observing a running application through uptime checks, logs, metrics, traces and alerts so problems are detected and understood quickly.',
    ['Start with an uptime check on a /health endpoint, centralized structured logs and error tracking (such as Sentry). Track the four golden signals: latency, traffic, errors and saturation.',
     'Alerts should be actionable and low-noise. Add a status page and runbooks for common incidents.'],
    ['node', `app.get("/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ status: "ok", uptime: process.uptime() });
  } catch {
    res.status(503).json({ status: "degraded" });
  }
});`],
    ['node', `app.use((req, res, next) => {
  const start = process.hrtime.bigint();
  res.on("finish", () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    console.log(JSON.stringify({ level: "info", method: req.method, path: req.path, status: res.statusCode, ms: Math.round(ms) }));
  });
  next();
});`],
    'Each request produces one structured JSON log line with method, path, status and duration.',
    ['Having no alerts until users complain.', 'Alerts so noisy that the team ignores them.'],
    ['Log in structured JSON.', 'Alert on user-visible symptoms.'],
    ['Monitor health, errors and latency.', 'Make alerts actionable.']),
];
