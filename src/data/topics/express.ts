import { t } from './helper';
import type { RawTopic } from '../../types';

export const express: RawTopic[] = [
  t('Introduction to Express.js', 'Beginner',
    'Express is a minimal, flexible web framework for Node.js that simplifies routing, middleware and HTTP handling.',
    ['Express builds on Node\'s http module and adds a clean routing API, a middleware pipeline and helpers like res.json. It is unopinionated, so you choose your own structure, validation and database tools.',
     'It is the most widely used Node.js framework, and many other tools and tutorials assume it.'],
    ['node', `import express from "express";
const app = express();
app.get("/", (req, res) => res.send("Hello"));
app.listen(3000);`],
    ['node', `import express from "express";

const app = express();
app.get("/", (req, res) => {
  res.send("Hello from Express");
});
app.listen(3000, () => console.log("Listening on http://localhost:3000"));`],
    'Visiting http://localhost:3000 shows "Hello from Express".',
    ['Thinking Express enforces a structure.', 'Skipping error handling because the framework is small.'],
    ['Organize routes into modules.', 'Add security middleware early.'],
    ['Express is a thin layer over Node http.', 'It centers on routes and middleware.']),

  t('Setting Up Express', 'Beginner',
    'Setting up Express means initializing an npm project, installing express and creating a server entry file.',
    ['Run npm init, install express, set "type": "module" to use import syntax and add a start script. Read the port from an environment variable with a fallback.',
     'Use node --watch (or nodemon) during development to restart automatically.'],
    ['bash', `mkdir api && cd api
npm init -y
npm install express
# package.json: "type": "module", "scripts": { "dev": "node --watch server.js" }`],
    ['node', `// server.js
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.get("/health", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => console.log("Server on port " + PORT));`],
    'npm run dev starts the server; GET /health returns {"status":"ok"}.',
    ['Hard-coding the port.', 'Forgetting express.json() so req.body is undefined.'],
    ['Create a /health endpoint.', 'Separate app creation from listening for easier testing.'],
    ['Install, import, create an app, listen.', 'Use environment variables for the port.']),

  t('Routing', 'Beginner',
    'Routing maps an HTTP method and URL path to a handler function.',
    ['Define routes with app.get, app.post, app.put, app.patch and app.delete. Use express.Router to group related routes in separate files and mount them under a prefix.',
     'Routes are matched in the order they are defined, so put specific routes before general ones and add a 404 handler at the end.'],
    ['node', `app.get("/path", handler);
app.post("/path", handler);
const router = express.Router();
app.use("/api/users", router);`],
    ['node', `// routes/users.js
import { Router } from "express";
const router = Router();
router.get("/", (req, res) => res.json([{ id: 1, name: "Asha" }]));
router.get("/:id", (req, res) => res.json({ id: Number(req.params.id) }));
export default router;

// server.js
import usersRouter from "./routes/users.js";
app.use("/api/users", usersRouter);
app.use((req, res) => res.status(404).json({ error: "Not found" }));`],
    'GET /api/users returns the list, GET /api/users/5 returns {"id":5}, other paths return a 404 JSON.',
    ['Putting a catch-all route before specific ones.', 'Writing all routes in one giant file.'],
    ['Use routers per resource.', 'Add a 404 handler last.'],
    ['Routes match method and path in order.', 'Routers organize groups of routes.']),

  t('Middleware', 'Intermediate',
    'Middleware are functions with access to the request, response and next that run in sequence and can modify them, end the response or pass control on.',
    ['app.use registers middleware for all requests or a path. A middleware must either send a response or call next(). Order matters: parsers and security middleware come first, routes next and error handlers last.',
     'Common middleware: express.json, cors, helmet, morgan for logging and rate limiters.'],
    ['node', `app.use((req, res, next) => {
  // do something
  next();
});`],
    ['node', `function requestLogger(req, res, next) {
  const start = Date.now();
  res.on("finish", () => {
    console.log(req.method, req.originalUrl, res.statusCode, Date.now() - start + "ms");
  });
  next();
}
app.use(requestLogger);
app.use(express.json());`],
    'Every request logs a line such as GET /api/users 200 4ms after the response finishes.',
    ['Forgetting next(), so the request hangs.', 'Registering error handlers before the routes.'],
    ['Keep middleware small and single-purpose.', 'Order them intentionally.'],
    ['Middleware runs in order.', 'Call next() or send a response.']),

  t('Request and Response', 'Beginner',
    'Handlers receive a request object describing the incoming HTTP request and a response object used to send the reply.',
    ['The request exposes method, url, headers, params, query and body. The response provides status(), json(), send(), redirect(), set() and more. Chain status and json: res.status(201).json(data).',
     'Send exactly one response per request. Calling res.send twice causes the "headers already sent" error.'],
    ['node', `req.method  req.params  req.query  req.body  req.headers
res.status(201).json({ ok: true });
res.redirect("/login");`],
    ['node', `app.get("/info", (req, res) => {
  res.status(200).json({
    method: req.method,
    path: req.path,
    userAgent: req.get("user-agent"),
  });
});`],
    'GET /info returns JSON with the request method, path and user agent.',
    ['Sending two responses in the same handler.', 'Forgetting to return after an early response.'],
    ['Return after sending early errors.', 'Use proper status codes.'],
    ['req describes input, res produces output.', 'Send one response only.']),

  t('Route Parameters', 'Beginner',
    'Route parameters capture parts of the URL path and are available in req.params.',
    ['Define them with a colon such as /users/:id. Values are always strings, so convert and validate them. Multiple parameters are allowed: /users/:userId/posts/:postId.',
     'router.param lets you run logic whenever a named parameter appears, for example to load a record.'],
    ['node', `app.get("/users/:id", (req, res) => {
  const id = req.params.id; // string
});`],
    ['node', `app.get("/users/:userId/posts/:postId", (req, res) => {
  const userId = Number(req.params.userId);
  const postId = Number(req.params.postId);
  if (!Number.isInteger(userId) || !Number.isInteger(postId)) {
    return res.status(400).json({ error: "Ids must be integers" });
  }
  res.json({ userId, postId });
});`],
    'GET /users/3/posts/9 returns {"userId":3,"postId":9}; GET /users/abc/posts/1 returns 400.',
    ['Assuming params are numbers.', 'Not validating ids before using them in queries.'],
    ['Validate and convert params.', 'Return 400 for malformed input.'],
    ['Params are strings in req.params.', 'Validate before use.']),

  t('Query Parameters', 'Beginner',
    'Query parameters come after the ? in a URL and are available in req.query, commonly used for filtering, sorting and pagination.',
    ['Values are strings (or arrays/objects for repeated keys), so parse numbers and apply defaults and limits. Cap the maximum page size to protect the server.',
     'Use query parameters for optional modifiers and path parameters for resource identity.'],
    ['node', `// GET /products?category=books&page=2
const { category, page = "1" } = req.query;`],
    ['node', `app.get("/products", (req, res) => {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Number.parseInt(req.query.limit, 10) || 10);
  const category = typeof req.query.category === "string" ? req.query.category : undefined;
  res.json({ page, limit, category });
});`],
    'GET /products?page=2&limit=500&category=books returns {"page":2,"limit":50,"category":"books"}.',
    ['Trusting numeric query values without parsing.', 'Allowing unlimited page sizes.'],
    ['Set defaults and maximums.', 'Check types (strings vs arrays).'],
    ['Query strings configure the request.', 'Parse, default and cap values.']),

  t('Request Body', 'Beginner',
    'The request body carries data sent by the client (usually JSON or form data) and is parsed into req.body by middleware.',
    ['Enable express.json() for JSON bodies and express.urlencoded({ extended: true }) for HTML forms. Without a parser, req.body is undefined.',
     'Set a body size limit and always validate the data. Never trust fields such as role or isAdmin sent by the client.'],
    ['node', `app.use(express.json({ limit: "100kb" }));
app.post("/items", (req, res) => { const { name } = req.body; });`],
    ['node', `app.use(express.json({ limit: "100kb" }));

app.post("/messages", (req, res) => {
  const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
  if (!text) return res.status(400).json({ error: "text is required" });
  res.status(201).json({ id: Date.now(), text });
});`],
    'POST {"text":"hi"} returns 201 with the saved message; an empty body returns 400.',
    ['Forgetting body parser middleware.', 'Copying the whole body into the database.'],
    ['Whitelist the fields you accept.', 'Limit body size.'],
    ['Body parsers fill req.body.', 'Validate and whitelist input.']),

  t('REST API Development in Express', 'Intermediate',
    'A REST API in Express exposes resources through HTTP methods and URLs, returning JSON and proper status codes.',
    ['Use nouns in URLs (/api/todos), methods for actions (GET list, POST create, PUT/PATCH update, DELETE remove) and status codes such as 200, 201, 204, 400, 404 and 500.',
     'Separate routing from business logic and data access to keep handlers thin and testable.'],
    ['text', `GET    /api/todos        list
POST   /api/todos        create
GET    /api/todos/:id    read one
PATCH  /api/todos/:id    update
DELETE /api/todos/:id    delete`],
    ['node', `let todos = [{ id: 1, title: "Learn Express", done: false }];
let nextId = 2;

app.get("/api/todos", (req, res) => res.json(todos));
app.post("/api/todos", (req, res) => {
  const todo = { id: nextId++, title: req.body.title, done: false };
  todos.push(todo);
  res.status(201).json(todo);
});
app.delete("/api/todos/:id", (req, res) => {
  todos = todos.filter(t => t.id !== Number(req.params.id));
  res.sendStatus(204);
});`],
    'POST returns 201 with the new todo, and DELETE returns 204 with no body.',
    ['Using verbs in URLs (/getTodos).', 'Returning 200 for every outcome.'],
    ['Use consistent naming and status codes.', 'Keep handlers thin.'],
    ['Resources, methods and status codes.', 'Handlers should delegate to services.']),

  t('Error Handling Middleware', 'Intermediate',
    'Error-handling middleware has four parameters (err, req, res, next) and centralizes how errors are turned into responses.',
    ['Register it after all routes. In Express 4, errors thrown in async handlers are not caught automatically, so wrap handlers or use a helper; Express 5 forwards rejected promises to the error handler.',
     'Return a safe message for clients and log details on the server. Do not leak stack traces in production.'],
    ['node', `app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: "Message" });
});`],
    ['node', `const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

app.get("/users/:id", asyncHandler(async (req, res) => {
  const user = await findUser(req.params.id);
  if (!user) { const e = new Error("User not found"); e.status = 404; throw e; }
  res.json(user);
}));

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: status === 500 ? "Internal server error" : err.message });
});`],
    'A missing user returns 404 with its message; unexpected errors return a generic 500 and are logged.',
    ['Putting the error handler before routes.', 'Sending stack traces to clients.'],
    ['Use one central error handler.', 'Log full details server-side only.'],
    ['Error middleware has four arguments.', 'Never leak internals to clients.']),

  t('Authentication Integration', 'Advanced',
    'Authentication in Express is added with middleware that verifies a session or token and attaches the user to the request.',
    ['A typical JWT flow: the login route verifies the password hash and returns a signed token; a protect middleware reads the Authorization header, verifies the token and sets req.user; protected routes use that middleware.',
     'Store secrets in environment variables, hash passwords with bcrypt or argon2 and use HTTPS.'],
    ['node', `import jwt from "jsonwebtoken";
const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: "15m" });`],
    ['node', `import jwt from "jsonwebtoken";

function requireAuth(req, res, next) {
  const header = req.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Missing token" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}
app.get("/api/me", requireAuth, (req, res) => res.json({ id: req.user.sub }));`],
    'Requests without a valid token get 401; valid ones receive the user id from the token.',
    ['Hard-coding the JWT secret.', 'Issuing tokens that never expire.'],
    ['Use short-lived access tokens.', 'Apply auth middleware per route or router.'],
    ['Middleware verifies identity and sets req.user.', 'Secrets belong in the environment.']),

  t('File Upload Concepts', 'Advanced',
    'File uploads arrive as multipart/form-data and are parsed by middleware such as Multer, which stores files on disk or in memory.',
    ['Restrict file size, allowed MIME types and the number of files, generate your own filenames and store uploads outside the public folder. Check the real content type, not just the extension.',
     'For production, upload to object storage such as S3 and scan files if users share them with others.'],
    ['node', `import multer from "multer";
const upload = multer({ dest: "uploads/", limits: { fileSize: 2 * 1024 * 1024 } });
app.post("/upload", upload.single("avatar"), (req, res) => {});`],
    ['node', `import multer from "multer";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => cb(null, ["image/png", "image/jpeg"].includes(file.mimetype)),
});

app.post("/avatar", upload.single("avatar"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "PNG or JPEG required" });
  res.status(201).json({ size: req.file.size });
});`],
    'A PNG under 2 MB returns 201 with its size; other file types or missing files return 400.',
    ['Trusting the filename sent by the client.', 'Saving uploads inside a publicly served folder.'],
    ['Limit size and type.', 'Generate server-side filenames.'],
    ['Uploads use multipart/form-data.', 'Constrain size, type and location.']),

  t('API Validation', 'Intermediate',
    'API validation checks that incoming data has the right shape, types and ranges before it reaches your logic or database.',
    ['Validate body, query and params at the edge of the application with a schema library such as Zod, Joi or express-validator. Return 400 (or 422) with clear field errors.',
     'Validation protects against bad data and many injection issues, but it complements, and does not replace, parameterized queries and authorization.'],
    ['node', `import { z } from "zod";
const schema = z.object({ email: z.string().email(), age: z.number().int().min(13) });
const result = schema.safeParse(req.body);`],
    ['node', `import { z } from "zod";

const createUser = z.object({
  name: z.string().trim().min(2).max(50),
  email: z.string().email(),
});

app.post("/users", (req, res) => {
  const parsed = createUser.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ errors: parsed.error.flatten().fieldErrors });
  }
  res.status(201).json(parsed.data);
});`],
    'Invalid input returns 400 with per-field errors; valid input returns 201 with the cleaned data.',
    ['Validating only on the client.', 'Passing req.body straight into database queries.'],
    ['Use one schema per endpoint.', 'Return field-level messages.'],
    ['Validate at the edge.', 'Schemas document and enforce your API.']),

  t('CORS in Express', 'Intermediate',
    'CORS (Cross-Origin Resource Sharing) is a browser mechanism that controls which origins may call your API; in Express it is configured with the cors middleware.',
    ['Browsers block cross-origin requests unless the server sends Access-Control-Allow-Origin. Complex requests trigger a preflight OPTIONS request that the middleware answers.',
     'Allow only the origins you trust. Using origin "*" together with credentials is not allowed, and CORS is not a security feature against non-browser clients.'],
    ['node', `import cors from "cors";
app.use(cors({ origin: "https://myapp.com", credentials: true }));`],
    ['node', `import cors from "cors";

const allowed = ["http://localhost:5173", "https://myapp.com"];
app.use(cors({
  origin(origin, cb) {
    if (!origin || allowed.includes(origin)) return cb(null, true);
    cb(new Error("Origin not allowed"));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true,
}));`],
    'Requests from the listed origins succeed in browsers; other origins are blocked.',
    ['Using cors() with defaults in production.', 'Treating CORS as authentication.'],
    ['Use an allowlist.', 'Test preflight requests.'],
    ['CORS is enforced by browsers.', 'Allowlist trusted origins.']),

  t('Express Project Structure', 'Intermediate',
    'A maintainable Express project separates routes, controllers, services, models, middleware and configuration into folders.',
    ['Routes map URLs to controllers, controllers translate HTTP into function calls and responses, services hold business logic and models or repositories talk to the database. This separation makes testing and change easier.',
     'Create the app in app.js (exported for tests) and start listening in server.js.'],
    ['text', `src/
├─ app.js            create and configure express app
├─ server.js         listen on a port
├─ config/           environment and constants
├─ routes/           URL -> controller mapping
├─ controllers/      HTTP handling
├─ services/         business logic
├─ models/           database access
├─ middleware/       auth, validation, errors
└─ utils/`],
    ['node', `// src/app.js
import express from "express";
import usersRouter from "./routes/users.js";
import { errorHandler } from "./middleware/errors.js";

export const app = express();
app.use(express.json());
app.use("/api/users", usersRouter);
app.use(errorHandler);

// src/server.js
import { app } from "./app.js";
app.listen(process.env.PORT || 3000);`],
    'The app can be imported by tests without starting a real server.',
    ['Putting business logic inside route handlers.', 'Creating circular imports between layers.'],
    ['Keep layers one-directional.', 'Export the app separately from listen().'],
    ['Separate HTTP from business logic.', 'Structure grows with the project.']),

  t('Express Best Practices', 'Intermediate',
    'Express best practices focus on security headers, validation, centralized error handling, logging, configuration and graceful operation.',
    ['Use helmet for security headers, rate limiting for sensitive routes, compression for responses, and run behind a reverse proxy with trust proxy configured correctly. Disable the x-powered-by header.',
     'Avoid synchronous blocking calls, set timeouts, use a structured logger and keep dependencies updated.'],
    ['node', `import helmet from "helmet";
import rateLimit from "express-rate-limit";
app.disable("x-powered-by");
app.use(helmet());`],
    ['node', `import helmet from "helmet";
import rateLimit from "express-rate-limit";

app.disable("x-powered-by");
app.use(helmet());
app.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 }));
app.use(express.json({ limit: "100kb" }));`],
    'Responses carry security headers and the auth routes allow only 20 requests per 15 minutes per client.',
    ['Exposing stack traces and framework headers.', 'No rate limiting on login endpoints.'],
    ['Add helmet and rate limits.', 'Keep a central error handler and logger.'],
    ['Secure defaults and limits protect your API.', 'Observe and handle errors centrally.']),
];
