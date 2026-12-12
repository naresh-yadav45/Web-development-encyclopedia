import { t } from './helper';
import type { RawTopic } from '../../types';

export const auth: RawTopic[] = [
  t('Authentication vs Authorization', 'Beginner',
    'Authentication verifies who a user is, while authorization decides what that user is allowed to do.',
    ['Authentication answers "Who are you?" through passwords, one-time codes, passkeys or social login. Authorization answers "What can you access?" using roles, permissions or policies.',
     'Always authenticate first, then authorize every request on the server. Failing authentication returns 401, failing authorization returns 403.'],
    ['text', `Authentication  -> identity   (login)           -> 401 if missing/invalid
Authorization   -> permission (can you do X?) -> 403 if not allowed`],
    ['node', `function requireRole(role) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: "Login required" });
    if (req.user.role !== role) return res.status(403).json({ error: "Forbidden" });
    next();
  };
}
app.delete("/api/users/:id", requireRole("admin"), deleteUser);`],
    'Anonymous callers get 401, non-admin users get 403, and admins can delete users.',
    ['Checking permissions only in the front end.', 'Returning 200 with an error message for unauthorized actions.'],
    ['Enforce authorization on the server.', 'Apply least privilege.'],
    ['Authentication = identity, authorization = permission.', '401 versus 403.']),

  t('Sessions', 'Intermediate',
    'A session is server-side state that remembers a logged-in user between requests, identified by a session id stored in a cookie.',
    ['After login the server creates a session record (in memory, Redis or a database) and sends the browser a random session id in a cookie. On each request the server looks up the id to find the user.',
     'Sessions are easy to revoke and keep data on the server. They need shared storage when running several servers, and cookies must be configured securely.'],
    ['node', `import session from "express-session";
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, secure: true, sameSite: "lax", maxAge: 1000 * 60 * 60 },
}));`],
    ['node', `app.post("/login", async (req, res) => {
  const user = await verifyCredentials(req.body.email, req.body.password);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  req.session.regenerate(() => {
    req.session.userId = user.id;
    res.json({ ok: true });
  });
});
app.post("/logout", (req, res) => req.session.destroy(() => res.sendStatus(204)));`],
    'Logging in creates a server-side session and sets a cookie; logout destroys the session.',
    ['Using the default in-memory store in production.', 'Not regenerating the session id after login.'],
    ['Use Redis or a database store.', 'Regenerate the session id on login.'],
    ['Sessions store state on the server.', 'The cookie only holds an id.']),

  t('Cookies', 'Beginner',
    'Cookies are small pieces of data a server asks the browser to store and send back with later requests to the same site.',
    ['Important attributes: HttpOnly (JavaScript cannot read it), Secure (HTTPS only), SameSite (Lax or Strict limit cross-site sending), Max-Age or Expires, Domain and Path.',
     'Use cookies for sessions and preferences. Do not store sensitive data in them and keep them small.'],
    ['http', `Set-Cookie: sid=abc123; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600`],
    ['node', `res.cookie("theme", "dark", { maxAge: 7 * 24 * 3600 * 1000, sameSite: "lax", secure: true });
res.cookie("sid", sessionId, { httpOnly: true, secure: true, sameSite: "strict" });
res.clearCookie("sid");`],
    'The browser stores both cookies; sid is invisible to JavaScript and only sent over HTTPS.',
    ['Missing HttpOnly on session cookies.', 'Storing personal data in cookies.'],
    ['Set HttpOnly, Secure and SameSite.', 'Keep cookies small.'],
    ['Cookies persist small data in the browser.', 'Flags control security.']),

  t('JWT', 'Intermediate',
    'A JSON Web Token (JWT) is a signed token containing claims about a user that a server can verify without looking up server-side session state.',
    ['A JWT has three Base64URL parts: header, payload and signature. The payload is encoded, not encrypted, so never put secrets in it. The server verifies the signature and the exp (expiry) claim.',
     'JWTs are hard to revoke before they expire, so keep access tokens short-lived and pair them with refresh tokens. Always verify the algorithm and use a strong secret or key pair.'],
    ['text', `header.payload.signature
{"alg":"HS256"}.{"sub":"42","role":"user","exp":1767225600}.<signature>`],
    ['node', `import jwt from "jsonwebtoken";

const token = jwt.sign({ sub: String(user.id), role: user.role }, process.env.JWT_SECRET, {
  algorithm: "HS256",
  expiresIn: "15m",
});

try {
  const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
  console.log(payload.sub);
} catch (err) {
  console.log("Invalid or expired token");
}`],
    'The token verifies successfully for 15 minutes; afterwards verify throws.',
    ['Storing sensitive data in the payload.', 'Accepting any algorithm or long-lived tokens.'],
    ['Use short expiry times.', 'Restrict allowed algorithms.'],
    ['JWTs are signed, not encrypted.', 'Short expiry limits damage.']),

  t('Password Hashing', 'Intermediate',
    'Password hashing converts a password into a fixed, one-way digest so the original password is never stored.',
    ['Use a slow, salted algorithm designed for passwords: Argon2id, bcrypt or scrypt. Plain SHA-256 or MD5 are far too fast and unsafe for this purpose. A salt is a random value that makes identical passwords hash differently.',
     'Compare using the library verify function, which is timing-safe. Never log or email passwords, and never build your own scheme.'],
    ['text', `password + random salt -> slow hash function -> stored hash
Login: verify(input, storedHash) -> true / false`],
    ['node', `import argon2 from "argon2";

const hash = await argon2.hash("correct horse battery staple");
console.log(hash.startsWith("$argon2id$"));
console.log(await argon2.verify(hash, "correct horse battery staple"));
console.log(await argon2.verify(hash, "wrong password"));`],
    `true
true
false`,
    ['Using MD5 or plain SHA for passwords.', 'Storing passwords in plain text.'],
    ['Use Argon2id or bcrypt.', 'Enforce minimum length and check against breached passwords.'],
    ['Hash passwords with slow, salted algorithms.', 'Never store plain text.']),

  t('Bcrypt', 'Intermediate',
    'bcrypt is a widely used password hashing algorithm with a built-in salt and an adjustable cost factor.',
    ['The cost factor (salt rounds) controls how slow hashing is; 10 to 12 is a common range, and you should raise it as hardware improves. The output includes the algorithm, cost and salt, so verification needs only the stored string.',
     'bcrypt only uses the first 72 bytes of the password, so very long inputs are truncated. Use the async functions to avoid blocking the event loop.'],
    ['node', `import bcrypt from "bcrypt";
const hash = await bcrypt.hash(password, 12);
const ok = await bcrypt.compare(password, hash);`],
    ['node', `import bcrypt from "bcrypt";

const SALT_ROUNDS = 12;
async function register(email, password) {
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  return db.users.insert({ email, passwordHash });
}
async function login(email, password) {
  const user = await db.users.findByEmail(email);
  const ok = user && await bcrypt.compare(password, user.passwordHash);
  return ok ? user : null;
}`],
    'Only the hash is saved; login compares the entered password against it.',
    ['Using synchronous bcrypt functions in a server.', 'Revealing whether the email or the password was wrong.'],
    ['Use a cost factor of 12 or higher where performance allows.', 'Return a generic login error.'],
    ['bcrypt embeds salt and cost in the hash.', 'Use async methods.']),

  t('OAuth Basics', 'Advanced',
    'OAuth 2.0 is an authorization framework that lets an app access a user\'s data on another service without receiving their password; OpenID Connect adds a standard login layer on top.',
    ['The authorization code flow with PKCE is the recommended flow for web, mobile and single-page apps: the app redirects the user to the provider, the user consents, the provider returns a short-lived code and the app exchanges it for tokens.',
     'Roles: resource owner (user), client (your app), authorization server and resource server. Use a well-maintained library or an identity provider rather than implementing the protocol yourself.'],
    ['text', `1. App redirects user -> Provider /authorize?client_id&redirect_uri&scope&state&code_challenge
2. User logs in and consents
3. Provider redirects back -> /callback?code=...&state=...
4. App POST /token (code + code_verifier) -> access token (+ id token)`],
    ['node', `import crypto from "node:crypto";

const state = crypto.randomBytes(16).toString("hex");
const verifier = crypto.randomBytes(32).toString("base64url");
const challenge = crypto.createHash("sha256").update(verifier).digest("base64url");

const url = new URL("https://accounts.example.com/authorize");
url.search = new URLSearchParams({
  response_type: "code",
  client_id: process.env.CLIENT_ID,
  redirect_uri: "https://myapp.com/callback",
  scope: "openid email profile",
  state,
  code_challenge: challenge,
  code_challenge_method: "S256",
}).toString();
console.log(url.origin);`],
    'The user is redirected to accounts.example.com; state and PKCE protect the flow against forgery and interception.',
    ['Skipping the state parameter.', 'Using the old implicit flow or storing client secrets in browser code.'],
    ['Use authorization code with PKCE.', 'Validate state and redirect URIs exactly.'],
    ['OAuth delegates access without sharing passwords.', 'PKCE and state are essential.']),

  t('Role-Based Access Control', 'Intermediate',
    'Role-Based Access Control (RBAC) grants permissions to roles and assigns roles to users, so access is managed by role rather than person.',
    ['Define a small set of roles such as admin, editor and viewer, and map each to permissions like "post:create". Check permissions on the server for every protected action.',
     'Combine RBAC with ownership checks (a user can edit only their own posts) and follow the principle of least privilege.'],
    ['node', `const permissions = {
  admin:  ["user:delete", "post:create", "post:delete"],
  editor: ["post:create", "post:delete"],
  viewer: [],
};`],
    ['node', `const permissions = {
  admin:  ["user:delete", "post:create", "post:delete"],
  editor: ["post:create", "post:delete"],
  viewer: [],
};
const can = (user, action) => permissions[user.role]?.includes(action) ?? false;

function authorize(action) {
  return (req, res, next) => (can(req.user, action) ? next() : res.status(403).json({ error: "Forbidden" }));
}
app.delete("/posts/:id", authorize("post:delete"), async (req, res) => {
  const post = await getPost(req.params.id);
  if (req.user.role !== "admin" && post.authorId !== req.user.id) return res.sendStatus(403);
  res.sendStatus(204);
});`],
    'Editors may delete posts, but only their own; admins may delete any post; viewers get 403.',
    ['Checking roles only in the UI.', 'Giving every user the admin role "temporarily".'],
    ['Check permissions server-side.', 'Combine roles with ownership checks.'],
    ['RBAC maps roles to permissions.', 'Least privilege reduces risk.']),

  t('Protected Routes', 'Intermediate',
    'Protected routes restrict pages and API endpoints to authenticated (and authorized) users, both in the frontend and, critically, on the server.',
    ['In React, a wrapper component checks the auth state and redirects to login if the user is missing. This improves user experience, but it is not security: the real protection is the server verifying the token or session on every API request.',
     'Preserve the intended destination so users return to it after login, and show a loading state while auth status is being determined.'],
    ['tsx', `function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <p>Loading...</p>;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  return <>{children}</>;
}`],
    ['tsx', `<Routes>
  <Route path="/login" element={<Login />} />
  <Route
    path="/dashboard"
    element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    }
  />
</Routes>`],
    'Visitors who are not logged in are redirected to /login and sent back to /dashboard after signing in.',
    ['Believing a hidden frontend route protects data.', 'Flashing protected content before auth state loads.'],
    ['Always verify on the server.', 'Handle the loading state.'],
    ['Frontend guards improve UX, servers provide security.', 'Redirect with a return path.']),

  t('Refresh Tokens', 'Advanced',
    'A refresh token is a long-lived credential used to obtain new short-lived access tokens without asking the user to log in again.',
    ['Keep access tokens short-lived (minutes) and refresh tokens longer-lived (days). Store refresh tokens in HttpOnly, Secure, SameSite cookies, hash them in the database and rotate them on every use so a stolen token is detected when reused.',
     'Revoke a user\'s refresh tokens on logout, password change or suspicious activity.'],
    ['text', `Login      -> access token (15 min) + refresh token (7 days, HttpOnly cookie)
API call   -> Authorization: Bearer <access>
401 expired-> POST /auth/refresh (cookie) -> new access + NEW refresh token
Logout     -> delete refresh token server-side`],
    ['node', `app.post("/auth/refresh", async (req, res) => {
  const token = req.cookies.refreshToken;
  const record = token && await tokens.findValid(hash(token));
  if (!record) return res.status(401).json({ error: "Please log in again" });
  await tokens.revoke(record.id);                       // rotation
  const newRefresh = await tokens.issue(record.userId);
  res.cookie("refreshToken", newRefresh, { httpOnly: true, secure: true, sameSite: "strict", path: "/auth" });
  res.json({ accessToken: signAccessToken(record.userId) });
});`],
    'Each refresh returns a new access token and replaces the refresh token; reused old tokens are rejected.',
    ['Storing refresh tokens in localStorage.', 'Never rotating or revoking them.'],
    ['Rotate on use.', 'Hash tokens at rest.'],
    ['Refresh tokens renew access tokens.', 'Rotation detects theft.']),

  t('Secure Authentication Practices', 'Advanced',
    'Secure authentication combines strong password handling, multi-factor authentication, safe session or token storage, rate limiting and careful error messages.',
    ['Offer MFA or passkeys, enforce HTTPS, limit login attempts and use generic errors such as "Invalid email or password". Hash passwords with Argon2id or bcrypt, regenerate sessions on login and invalidate them on logout.',
     'Protect password reset flows with single-use, expiring tokens, notify users of security events and log authentication events without logging secrets. Consider using an established identity provider instead of building everything yourself.'],
    ['text', `[x] HTTPS and HSTS            [x] Argon2id / bcrypt hashing
[x] Rate limit login           [x] Generic error messages
[x] MFA / passkeys             [x] HttpOnly, Secure, SameSite cookies
[x] Single-use reset tokens    [x] Log events, never secrets`],
    ['node', `const loginLimiter = rateLimit({ windowMs: 15 * 60_000, limit: 10 });

app.post("/login", loginLimiter, async (req, res) => {
  const user = await findByEmail(req.body.email);
  const valid = user && await verifyPassword(user.passwordHash, req.body.password);
  if (!valid) return res.status(401).json({ error: "Invalid email or password" });
  req.session.regenerate(() => { req.session.userId = user.id; res.json({ ok: true }); });
});`],
    'Attackers get no hint whether the email exists, and brute force attempts are throttled.',
    ['Revealing which field was wrong.', 'Skipping rate limits and MFA for admin accounts.'],
    ['Require MFA for privileged accounts.', 'Use well-tested libraries or identity providers.'],
    ['Layer defenses.', 'Prefer established identity solutions.']),
];
