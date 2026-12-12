import { t } from './helper';
import type { RawTopic } from '../../types';

export const security: RawTopic[] = [
  t('HTTPS', 'Beginner',
    'HTTPS is HTTP over TLS, which encrypts traffic, verifies the server identity and prevents tampering between browser and server.',
    ['TLS uses certificates issued by trusted certificate authorities. Free automated certificates from Let\'s Encrypt are available, and most hosting platforms enable HTTPS automatically.',
     'Redirect HTTP to HTTPS and send the Strict-Transport-Security (HSTS) header so browsers always use HTTPS for your site. Mixed content (HTTP resources on an HTTPS page) is blocked or insecure.'],
    ['http', `Strict-Transport-Security: max-age=31536000; includeSubDomains`],
    ['node', `app.use((req, res, next) => {
  if (req.secure || req.get("x-forwarded-proto") === "https") return next();
  res.redirect(301, "https://" + req.get("host") + req.originalUrl);
});
// behind a proxy: app.set("trust proxy", 1);`],
    'HTTP requests are redirected to HTTPS and browsers remember to use HTTPS.',
    ['Serving login pages over HTTP.', 'Setting HSTS before HTTPS works everywhere.'],
    ['Enable HTTPS everywhere.', 'Add HSTS once the site is fully HTTPS.'],
    ['HTTPS encrypts and authenticates traffic.', 'Redirect and use HSTS.']),

  t('CORS Security', 'Intermediate',
    'CORS is a browser policy that decides which other origins can read responses from your server; misconfiguring it can expose authenticated data.',
    ['The same-origin policy blocks scripts from reading cross-origin responses. CORS headers relax that for chosen origins. Reflecting any Origin header with credentials allowed lets malicious sites read logged-in user data.',
     'CORS only affects browsers and does not stop other clients from calling your API, so it never replaces authentication and authorization.'],
    ['http', `Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Credentials: true
Vary: Origin`],
    ['node', `const allowed = new Set(["https://app.example.com"]);

app.use((req, res, next) => {
  const origin = req.get("origin");
  if (origin && allowed.has(origin)) {
    res.set("Access-Control-Allow-Origin", origin);
    res.set("Access-Control-Allow-Credentials", "true");
    res.set("Vary", "Origin");
  }
  next();
});`],
    'Only the allowed origin can read credentialed responses in a browser.',
    ['Reflecting the request Origin blindly.', 'Using "*" with sensitive APIs.'],
    ['Allowlist exact origins.', 'Always add Vary: Origin.'],
    ['CORS relaxes the same-origin policy.', 'Allowlist trusted origins only.']),

  t('XSS', 'Intermediate',
    'Cross-Site Scripting (XSS) is an attack where untrusted data is rendered as executable script in another user\'s browser.',
    ['Types: stored (saved in a database), reflected (in a URL or form response) and DOM-based (client-side code writes untrusted data to the page). Attackers can steal sessions, perform actions as the user or alter the page.',
     'Defend by escaping output for its context, using frameworks that escape by default (React, Vue), avoiding innerHTML and dangerouslySetInnerHTML with untrusted data, sanitizing required HTML with DOMPurify and adding a Content Security Policy.'],
    ['javascript', `// Vulnerable
element.innerHTML = userInput;
// Safe
element.textContent = userInput;`],
    ['javascript', `const userInput = '<img src=x onerror="alert(1)">';
const safe = document.createElement("p");
safe.textContent = userInput;          // rendered as text, not HTML
document.body.append(safe);
console.log(safe.innerHTML);`],
    '&lt;img src=x onerror="alert(1)"&gt; (the markup is displayed as plain text and never executes)',
    ['Using innerHTML with user content.', 'Trusting sanitization done only on the client.'],
    ['Escape by context.', 'Use textContent and a strict CSP.'],
    ['XSS runs attacker script in the victim\'s browser.', 'Escape output and avoid innerHTML.']),

  t('CSRF', 'Intermediate',
    'Cross-Site Request Forgery (CSRF) tricks a logged-in user\'s browser into sending an unwanted request to a site where they are authenticated.',
    ['Because browsers automatically attach cookies, a malicious page can trigger a state-changing request to your site. Defenses: SameSite cookies (Lax or Strict), anti-CSRF tokens in forms, checking the Origin header and requiring custom headers for APIs.',
     'Never perform state changes with GET requests. APIs that use Authorization headers with tokens (not cookies) are not vulnerable in the same way.'],
    ['html', `<form method="post" action="/transfer">
  <input type="hidden" name="_csrf" value="RANDOM_TOKEN_FROM_SERVER" />
  <button>Send</button>
</form>`],
    ['node', `app.use(session({ cookie: { httpOnly: true, secure: true, sameSite: "lax" }, secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false }));

function verifyOrigin(req, res, next) {
  const origin = req.get("origin");
  if (["POST", "PUT", "PATCH", "DELETE"].includes(req.method) && origin !== "https://app.example.com") {
    return res.status(403).json({ error: "Bad origin" });
  }
  next();
}
app.use(verifyOrigin);`],
    'Forged cross-site requests are rejected because the origin or token does not match.',
    ['Changing data with GET requests.', 'Relying only on CORS for CSRF protection.'],
    ['Use SameSite cookies and CSRF tokens.', 'Check the Origin header on state-changing requests.'],
    ['CSRF abuses automatic cookies.', 'SameSite and tokens defend against it.'],
    { noPreview: true }),

  t('SQL Injection Prevention', 'Intermediate',
    'SQL injection happens when untrusted input is concatenated into a SQL query, letting attackers change its meaning; the fix is parameterized queries.',
    ['With parameters the query structure and the data travel separately, so input can never become SQL code. ORMs and query builders parameterize automatically, but raw query escape hatches still need care.',
     'Also apply least privilege to the database account, validate input and never show raw database errors to users.'],
    ['sql', `-- vulnerable: "SELECT * FROM users WHERE email = '" + email + "'"
-- safe:
SELECT * FROM users WHERE email = $1;`],
    ['node', `// Vulnerable
const bad = await db.query("SELECT * FROM users WHERE email = '" + email + "'");

// Safe: parameterized
const good = await db.query("SELECT id, name FROM users WHERE email = $1", [email]);

// Dynamic column names must come from an allowlist
const SORT = { name: "name", date: "created_at" };
const col = SORT[req.query.sort] || "created_at";
await db.query("SELECT id FROM users ORDER BY " + col);`],
    'Input such as \' OR 1=1 -- is treated as plain text and matches nothing.',
    ['String concatenation in queries.', 'Giving the app database account admin rights.'],
    ['Always use parameters.', 'Use allowlists for identifiers.'],
    ['Parameters separate code from data.', 'Least privilege limits damage.']),

  t('Input Validation', 'Beginner',
    'Input validation checks that data from users and external systems matches expected type, format, length and range before use.',
    ['Validate on the server (client validation is only for usability). Prefer allowlists (what is valid) over blocklists. Validate and normalize early, and encode output separately for its destination.',
     'Schema libraries such as Zod, Joi and Valibot make validation declarative and keep types and checks in sync.'],
    ['node', `import { z } from "zod";
const schema = z.object({ username: z.string().min(3).max(20).regex(/^[a-z0-9_]+$/i) });`],
    ['node', `import { z } from "zod";

const Signup = z.object({
  username: z.string().trim().min(3).max(20).regex(/^[a-z0-9_]+$/i),
  email: z.string().email(),
  age: z.coerce.number().int().min(13).max(120),
});

const result = Signup.safeParse({ username: "asha_dev", email: "asha@example.com", age: "21" });
console.log(result.success, result.success ? result.data.age : result.error.issues.length);`],
    'true 21 (the string age is coerced to a number); invalid input produces a list of issues.',
    ['Validating only in the browser.', 'Blocklisting a few bad characters.'],
    ['Use schemas and allowlists.', 'Reject early with clear messages.'],
    ['Validate on the server.', 'Prefer allowlists.']),

  t('Secure Cookies', 'Intermediate',
    'Secure cookies use attributes that limit how cookies are sent and who can read them, protecting sessions from theft and misuse.',
    ['HttpOnly hides the cookie from JavaScript (limits XSS impact), Secure sends it only over HTTPS, SameSite limits cross-site sending (CSRF defense) and Max-Age bounds lifetime. The __Host- prefix forces Secure, Path=/ and no Domain.',
     'Session cookies should have short lifetimes, be regenerated on login and be invalidated on logout.'],
    ['http', `Set-Cookie: __Host-sid=9f2c...; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=3600`],
    ['node', `res.cookie("__Host-sid", sessionId, {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/",
  maxAge: 60 * 60 * 1000,
});`],
    'JavaScript cannot read the cookie, and browsers send it only over HTTPS to this site.',
    ['Session cookies without HttpOnly.', 'Very long session lifetimes.'],
    ['Use HttpOnly, Secure and SameSite together.', 'Use the __Host- prefix when possible.'],
    ['Cookie flags are core defenses.', 'Short lifetimes reduce risk.'],
    { noPreview: true }),

  t('Content Security Policy', 'Advanced',
    'Content Security Policy (CSP) is a response header that tells the browser which sources of scripts, styles, images and other resources are allowed, greatly reducing XSS impact.',
    ['Start with default-src \'self\' and allow only what you need. Avoid unsafe-inline for scripts; use nonces or hashes instead. frame-ancestors controls who can embed your site, replacing X-Frame-Options.',
     'Deploy first with Content-Security-Policy-Report-Only to see what would break, then enforce. Libraries like helmet set a reasonable baseline.'],
    ['http', `Content-Security-Policy: default-src 'self'; script-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'self'`],
    ['node', `import helmet from "helmet";

app.use(helmet.contentSecurityPolicy({
  useDefaults: true,
  directives: {
    "script-src": ["'self'"],
    "img-src": ["'self'", "data:"],
    "frame-ancestors": ["'none'"],
  },
}));`],
    'Inline scripts and scripts from other origins are blocked by the browser even if an attacker injects them.',
    ['Allowing unsafe-inline and unsafe-eval broadly.', 'Enforcing a policy without testing.'],
    ['Roll out in report-only mode first.', 'Use nonces for required inline scripts.'],
    ['CSP restricts where resources can load from.', 'It limits XSS damage.']),

  t('Authentication Security', 'Intermediate',
    'Authentication security covers the practices that protect login systems: strong password policy, hashing, MFA, throttling, safe recovery and monitoring.',
    ['Check passwords against breached lists and prefer length over complexity rules. Throttle failed logins, notify users of new sign-ins and require re-authentication for sensitive actions. Password reset links must be single-use, short-lived and unguessable.',
     'Return identical responses for unknown and known accounts on login and reset to avoid user enumeration.'],
    ['text', `Signup  : length >= 12, breached password check, hash with Argon2id
Login   : rate limit, generic error, MFA, notify on new device
Reset   : random 32-byte token, hashed in DB, expires in 15 minutes, single-use
Session : regenerate on login, expire on logout`],
    ['node', `import crypto from "node:crypto";

async function createResetToken(userId) {
  const token = crypto.randomBytes(32).toString("base64url");
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  await db.resetTokens.insert({ userId, tokenHash, expiresAt: Date.now() + 15 * 60_000, used: false });
  return token; // sent by email, only the hash is stored
}`],
    'Only a hash of the reset token is stored, so a database leak does not expose usable links.',
    ['Different messages for unknown email and wrong password.', 'Long-lived reset links.'],
    ['Hash reset tokens.', 'Enable MFA wherever possible.'],
    ['Defend login, reset and sessions together.', 'Avoid user enumeration.']),

  t('Dependency Security', 'Intermediate',
    'Dependency security manages the risk of vulnerable or malicious third-party packages in your project.',
    ['Most of your running code is third party. Commit lock files, install with npm ci in CI, run npm audit, enable Dependabot or Renovate, and review new dependencies for maintenance, popularity and install scripts.',
     'Beware typosquatting (packages with names similar to popular ones) and avoid unnecessary packages. Pin versions in production builds.'],
    ['bash', `npm audit
npm audit fix
npm outdated
npm ci --ignore-scripts`],
    ['yaml', `# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: npm
    directory: "/"
    schedule:
      interval: weekly
    open-pull-requests-limit: 5`],
    'Dependabot opens weekly pull requests for outdated or vulnerable packages.',
    ['Installing packages without checking them.', 'Ignoring audit warnings forever.'],
    ['Keep dependencies few and updated.', 'Use lock files and CI audits.'],
    ['Third-party code is part of your attack surface.', 'Automate updates and audits.']),

  t('Environment Variables and Secrets', 'Beginner',
    'Secrets such as API keys, database passwords and signing keys must be kept out of source code and loaded from the environment or a secret manager.',
    ['Never commit .env files. Use different secrets for development, staging and production, rotate them regularly and give each key the minimum permissions it needs. Frontend bundles are public: anything in client code, including VITE_ or NEXT_PUBLIC_ variables, is visible to every user.',
     'If a secret leaks, revoke and replace it immediately, because deleting it from Git history is not enough.'],
    ['bash', `# .env  (never commit)
DATABASE_URL=postgres://user:password@localhost:5432/app
JWT_SECRET=replace-me-with-a-long-random-value

# .env.example (commit this one)
DATABASE_URL=
JWT_SECRET=`],
    ['node', `const required = ["DATABASE_URL", "JWT_SECRET"];
for (const key of required) {
  if (!process.env[key]) throw new Error("Missing environment variable: " + key);
}
// generate a strong secret:
// node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`],
    'The app refuses to start if a required secret is missing instead of running insecurely.',
    ['Putting secrets in frontend code.', 'Reusing the same secrets across environments.'],
    ['Use a secret manager in production.', 'Rotate secrets after any suspected leak.'],
    ['Secrets belong outside the code.', 'Client-side variables are public.']),

  t('OWASP Top 10 Overview', 'Intermediate',
    'The OWASP Top 10 is a regularly updated awareness list of the most critical web application security risks, maintained by the Open Web Application Security Project.',
    ['Categories include broken access control, cryptographic failures, injection, insecure design, security misconfiguration, vulnerable and outdated components, authentication failures, software and data integrity failures, logging and monitoring failures and server-side request forgery (SSRF). Check owasp.org for the current edition and ordering.',
     'Use it as a checklist for design reviews and testing. The OWASP Cheat Sheet Series gives practical defensive guidance for each area.'],
    ['text', `Broken access control        -> check authorization on every request
Cryptographic failures        -> HTTPS, strong hashing, no secrets in code
Injection                     -> parameterized queries, output encoding
Insecure design               -> threat modeling, secure defaults
Security misconfiguration     -> hardened headers, no default passwords
Vulnerable components         -> dependency audits and updates
Authentication failures       -> MFA, rate limits, secure sessions
Integrity failures            -> verify updates, lock CI/CD pipelines
Logging and monitoring        -> log security events, alert on abuse
SSRF                          -> allowlist outbound URLs`],
    ['node', `// Broken access control: always check ownership on the server
app.get("/api/invoices/:id", requireAuth, async (req, res) => {
  const invoice = await db.invoices.findById(req.params.id);
  if (!invoice || invoice.ownerId !== req.user.id) return res.sendStatus(404);
  res.json(invoice);
});`],
    'Users can only read their own invoices; other ids look like they do not exist.',
    ['Treating the list as a one-time compliance task.', 'Fixing symptoms without secure design.'],
    ['Review the current OWASP list regularly.', 'Use the Cheat Sheet Series while coding.'],
    ['OWASP Top 10 highlights common risks.', 'Access control and injection stay critical.']),
];
