import { t } from './helper';
import type { RawTopic } from '../../types';

export const rest: RawTopic[] = [
  t('Introduction to APIs', 'Beginner',
    'An API (Application Programming Interface) is a contract that lets one piece of software request data or actions from another.',
    ['A web API exposes functionality over HTTP so browsers, mobile apps and other servers can use it. The consumer needs to know only the URLs, inputs and outputs, not the implementation.',
     'Good APIs are consistent, documented, versioned and secure. Common styles include REST, GraphQL and gRPC.'],
    ['text', `Client  --- HTTP request --->  API server  ---> Database
Client  <-- JSON response ---  API server  <---`],
    ['javascript', `fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(res => res.json())
  .then(user => console.log(user.name))
  .catch(() => console.log("Request failed"));`],
    'Prints the name of user 1 (requires an internet connection).',
    ['Exposing internal database structure directly.', 'Changing responses without versioning.'],
    ['Design the API from the consumer\'s perspective.', 'Document every endpoint.'],
    ['APIs are contracts between systems.', 'Web APIs use HTTP.']),

  t('Client-Server Architecture', 'Beginner',
    'In client-server architecture, clients send requests and servers process them and return responses, usually over a network.',
    ['The client (browser, mobile app) handles the user interface, while the server holds business logic, data and security rules. The server never trusts the client because clients can be modified.',
     'The model is request-response and, in plain HTTP, stateless: each request carries everything the server needs.'],
    ['text', `Browser  ->  CDN / Load balancer  ->  App server  ->  Database
   ^                                             |
   +--------------- response --------------------+`],
    ['http', `GET /api/courses HTTP/1.1
Host: example.com
Accept: application/json`],
    'The server responds with a status line, headers and a JSON body listing courses.',
    ['Trusting data validated only on the client.', 'Storing session state in server memory without planning for scale.'],
    ['Validate on the server.', 'Keep servers stateless where possible.'],
    ['Clients request, servers respond.', 'Never trust the client.']),

  t('HTTP', 'Beginner',
    'HTTP (HyperText Transfer Protocol) is the text-based request-response protocol that powers the web; HTTPS is HTTP over TLS encryption.',
    ['A request has a method, a path, headers and an optional body. A response has a status code, headers and an optional body. HTTP is stateless, so cookies, tokens or headers carry state between requests.',
     'HTTP/2 and HTTP/3 improve performance with multiplexing but keep the same semantics.'],
    ['http', `METHOD /path HTTP/1.1
Header-Name: value

optional body`],
    ['http', `POST /api/login HTTP/1.1
Host: example.com
Content-Type: application/json

{"email":"asha@example.com","password":"example-only"}

HTTP/1.1 200 OK
Content-Type: application/json

{"token":"example.jwt.token"}`],
    'A login request body is sent and the server answers 200 with a token in JSON.',
    ['Sending credentials over plain HTTP.', 'Putting secrets in URLs, which appear in logs.'],
    ['Use HTTPS everywhere.', 'Send secrets in headers or bodies, never in the URL.'],
    ['HTTP is request-response and stateless.', 'HTTPS adds encryption.']),

  t('HTTP Methods', 'Beginner',
    'HTTP methods describe the intended action on a resource: GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS.',
    ['GET reads and must not change data. POST creates or triggers actions. PUT replaces a resource and PATCH partially updates it. DELETE removes it. GET, PUT and DELETE are idempotent: repeating them has the same effect as doing it once.',
     'Safe methods (GET, HEAD) do not modify state. Never use GET for actions with side effects.'],
    ['text', `GET     read           safe, idempotent
POST    create/action  not idempotent
PUT     replace        idempotent
PATCH   partial update usually not idempotent
DELETE  remove         idempotent`],
    ['http', `GET    /api/users/5          -> 200 user
POST   /api/users            -> 201 created user
PUT    /api/users/5          -> 200 replaced user
PATCH  /api/users/5          -> 200 updated field
DELETE /api/users/5          -> 204 no content`],
    'Each call maps to one CRUD action on the users resource.',
    ['Using GET for deletes or changes.', 'Using POST for everything.'],
    ['Pick the method that matches the semantics.', 'Make PUT and DELETE idempotent.'],
    ['Methods express intent.', 'Idempotency makes retries safe.']),

  t('Status Codes', 'Beginner',
    'HTTP status codes tell the client the result of the request, grouped by the first digit: 1xx info, 2xx success, 3xx redirect, 4xx client error, 5xx server error.',
    ['Frequently used codes: 200 OK, 201 Created, 204 No Content, 301 and 302 redirects, 400 Bad Request, 401 Unauthorized (not authenticated), 403 Forbidden (not allowed), 404 Not Found, 409 Conflict, 422 Unprocessable Content, 429 Too Many Requests and 500 Internal Server Error.',
     'Return the most accurate code and include a helpful error body. Do not return 200 with an error message inside.'],
    ['text', `2xx success   200 201 204
3xx redirect  301 302 304
4xx client    400 401 403 404 409 422 429
5xx server    500 502 503`],
    ['node', `app.post("/api/users", (req, res) => {
  if (!req.body.email) return res.status(400).json({ error: "email is required" });
  if (emailExists(req.body.email)) return res.status(409).json({ error: "email already registered" });
  const user = createUser(req.body);
  res.status(201).json(user);
});`],
    '400 for missing email, 409 for a duplicate, 201 with the new user otherwise.',
    ['Returning 200 for errors.', 'Confusing 401 with 403.'],
    ['Use specific codes.', 'Provide machine-readable error bodies.'],
    ['Codes communicate outcome.', '401 means unauthenticated, 403 means forbidden.']),

  t('HTTP Headers', 'Intermediate',
    'HTTP headers carry metadata about the request or response, such as content type, authentication, caching and CORS rules.',
    ['Important request headers: Content-Type, Accept, Authorization, User-Agent. Important response headers: Content-Type, Cache-Control, Set-Cookie, Location and CORS headers like Access-Control-Allow-Origin.',
     'Security headers such as Strict-Transport-Security and Content-Security-Policy protect browsers from common attacks.'],
    ['http', `Content-Type: application/json
Authorization: Bearer <token>
Cache-Control: max-age=3600
Access-Control-Allow-Origin: https://app.example.com`],
    ['javascript', `fetch("https://jsonplaceholder.typicode.com/posts/1", {
  headers: { Accept: "application/json" },
}).then(res => {
  console.log(res.status, res.headers.get("content-type"));
}).catch(() => console.log("Request failed"));`],
    'Prints 200 and a content type such as application/json; charset=utf-8 (requires internet).',
    ['Sending JSON without a Content-Type header.', 'Missing cache headers on static assets.'],
    ['Set explicit Content-Type.', 'Use Cache-Control wisely.'],
    ['Headers carry metadata.', 'Content-Type, Authorization and Cache-Control are essential.']),

  t('Request and Response', 'Beginner',
    'An API exchange consists of a request (method, URL, headers, body) from the client and a response (status, headers, body) from the server.',
    ['The URL identifies the resource, query strings refine it, and the body carries data for POST, PUT and PATCH. The response body usually uses JSON.',
     'A consistent response shape, for example always using the same error format, makes clients simpler.'],
    ['http', `POST /api/todos HTTP/1.1
Content-Type: application/json

{"title":"Learn REST"}

HTTP/1.1 201 Created
Location: /api/todos/12

{"id":12,"title":"Learn REST","done":false}`],
    ['javascript', `const request = { method: "POST", path: "/api/todos", body: { title: "Learn REST" } };
const response = { status: 201, headers: { Location: "/api/todos/12" }, body: { id: 12, title: "Learn REST", done: false } };
console.log(request.method, request.path);
console.log(response.status, response.headers.Location);`],
    `POST /api/todos
201 /api/todos/12`,
    ['Returning different error formats from different endpoints.', 'Omitting the Location header on 201.'],
    ['Use one consistent error shape.', 'Return the created resource.'],
    ['Request and response both have headers and bodies.', 'Consistency helps clients.']),

  t('JSON in APIs', 'Beginner',
    'JSON is the most common data format for APIs: a text representation of objects, arrays, strings, numbers, booleans and null.',
    ['Set Content-Type: application/json and use consistent naming (camelCase or snake_case, but not both). Use ISO 8601 for dates, and strings for large ids that exceed JavaScript\'s safe integer range.',
     'Always return valid JSON, including for errors, and never include secrets such as password hashes.'],
    ['json', `{
  "id": 12,
  "title": "Learn REST",
  "done": false,
  "tags": ["api", "http"],
  "dueDate": "2026-12-31T00:00:00Z"
}`],
    ['javascript', `const user = { id: 1, name: "Asha", passwordHash: "x", joinedAt: new Date("2026-01-01T00:00:00Z") };
const { passwordHash, ...safe } = user;
console.log(JSON.stringify(safe));`],
    '{"id":1,"name":"Asha","joinedAt":"2026-01-01T00:00:00.000Z"}',
    ['Mixing naming conventions.', 'Leaking internal fields such as password hashes.'],
    ['Return only the fields clients need.', 'Use ISO 8601 dates.'],
    ['JSON is the standard API format.', 'Filter sensitive fields before sending.']),

  t('REST Principles', 'Intermediate',
    'REST (Representational State Transfer) is an architectural style built on resources, uniform HTTP semantics, statelessness and cacheability.',
    ['Core constraints: client-server separation, stateless requests, cacheable responses, a uniform interface (resources identified by URLs, manipulated through representations) and a layered system. Fully "hypermedia-driven" REST (HATEOAS) is rarer in practice.',
     'Use plural nouns for collections (/users), nested paths for clear ownership (/users/5/orders) and avoid verbs in URLs.'],
    ['text', `/users            collection
/users/5          one resource
/users/5/orders   sub-collection

Good: GET /users/5      Bad: GET /getUser?id=5`],
    ['http', `GET    /api/v1/books          list books
POST   /api/v1/books          create a book
GET    /api/v1/books/7        get book 7
PUT    /api/v1/books/7        replace book 7
DELETE /api/v1/books/7        delete book 7`],
    'Resources are nouns, and the HTTP method says what to do with them.',
    ['Verbs in URLs.', 'Storing client session state on the server for each request.'],
    ['Model resources, not actions.', 'Keep requests self-contained.'],
    ['REST uses resources and standard HTTP.', 'Statelessness enables scaling.']),

  t('CRUD in REST', 'Beginner',
    'CRUD (Create, Read, Update, Delete) operations map directly to REST endpoints and HTTP methods.',
    ['Create: POST to the collection returning 201. Read: GET collection or item. Update: PUT or PATCH to the item. Delete: DELETE the item returning 204. Validate input and return 404 if the item does not exist.',
     'Collection endpoints should support pagination so responses do not grow without limit.'],
    ['text', `Create  POST   /items
Read    GET    /items, GET /items/:id
Update  PATCH  /items/:id
Delete  DELETE /items/:id`],
    ['javascript', `const items = [];
let id = 1;
const create = (data) => { const item = { id: id++, ...data }; items.push(item); return item; };
const update = (itemId, patch) => Object.assign(items.find(i => i.id === itemId), patch);
const remove = (itemId) => items.splice(items.findIndex(i => i.id === itemId), 1);

create({ name: "Pen" });
update(1, { name: "Gel pen" });
console.log(items);
remove(1);
console.log(items.length);`],
    `[ { id: 1, name: 'Gel pen' } ]
0`,
    ['Using PUT for tiny changes, overwriting fields.', 'Returning 200 for a missing item.'],
    ['Use PATCH for partial updates.', 'Return 404 for unknown ids.'],
    ['CRUD maps to POST, GET, PUT/PATCH, DELETE.', 'Handle missing resources.']),

  t('API Testing', 'Intermediate',
    'API testing verifies that endpoints return correct data, status codes and errors, using manual tools, automated tests and contract checks.',
    ['Test the happy path, validation errors, authentication and authorization failures, and edge cases. Automated tests with a library such as Supertest run in CI on every change.',
     'Keep tests independent with their own data, and test the contract (status, headers, body shape), not implementation details.'],
    ['bash', `curl -i -X POST http://localhost:3000/api/todos \\
  -H "Content-Type: application/json" \\
  -d '{"title":"Learn REST"}'`],
    ['node', `import request from "supertest";
import { app } from "../src/app.js";
import { test } from "node:test";
import assert from "node:assert/strict";

test("POST /api/todos creates a todo", async () => {
  const res = await request(app).post("/api/todos").send({ title: "Learn REST" });
  assert.equal(res.status, 201);
  assert.equal(res.body.title, "Learn REST");
});
test("POST /api/todos rejects empty title", async () => {
  const res = await request(app).post("/api/todos").send({});
  assert.equal(res.status, 400);
});`],
    'Both tests pass: valid input returns 201 and invalid input returns 400.',
    ['Testing only the happy path.', 'Tests that depend on each other\'s data.'],
    ['Run tests in CI.', 'Cover error cases and auth.'],
    ['Test status, headers and body.', 'Automate in CI.']),

  t('Postman Concepts', 'Beginner',
    'Postman is a tool for building, sending and organizing API requests, with collections, environments, variables and test scripts.',
    ['Collections group related requests, environments hold variables such as baseUrl and token for dev, staging and production, and scripts can assert on responses and save values for later requests.',
     'Similar tools include Insomnia, Bruno and the VS Code REST Client. Never commit tokens or secrets stored in exported collections.'],
    ['text', `Collection: Todo API
├─ Auth / Login           POST {{baseUrl}}/auth/login
├─ Todos / List           GET  {{baseUrl}}/todos
└─ Todos / Create         POST {{baseUrl}}/todos
Environment: baseUrl = http://localhost:3000/api`],
    ['node', `// Postman "Tests" tab
pm.test("Status is 201", function () {
  pm.response.to.have.status(201);
});
pm.test("Has an id", function () {
  const json = pm.response.json();
  pm.expect(json.id).to.be.a("number");
  pm.environment.set("todoId", json.id);
});`],
    'Postman reports two passing tests and stores todoId for the next request.',
    ['Hard-coding URLs and tokens in every request.', 'Sharing collections that contain secrets.'],
    ['Use environments for variables.', 'Add basic assertions to requests.'],
    ['Collections and environments organize requests.', 'Scripts add automated checks.'],
    { }),

  t('Pagination', 'Intermediate',
    'Pagination splits large collections into pages so responses stay small and fast, using offset/limit or cursor-based approaches.',
    ['Offset pagination (?page=2&limit=20) is simple but gets slow for deep pages and can skip or repeat items when data changes. Cursor pagination (?after=<id>) is stable and fast for feeds and large tables.',
     'Return metadata such as total count, next cursor or links so clients know how to continue, and cap the maximum page size.'],
    ['http', `GET /api/posts?page=2&limit=20
GET /api/posts?limit=20&after=eyJpZCI6NDJ9`],
    ['node', `app.get("/api/posts", async (req, res) => {
  const limit = Math.min(50, Number(req.query.limit) || 20);
  const after = Number(req.query.after) || 0;
  const rows = await db.query(
    "SELECT id, title FROM posts WHERE id > $1 ORDER BY id LIMIT $2",
    [after, limit + 1],
  );
  const hasMore = rows.length > limit;
  const items = rows.slice(0, limit);
  res.json({ items, nextCursor: hasMore ? items[items.length - 1].id : null });
});`],
    'Returns up to 20 posts after the given id plus a nextCursor when more items exist.',
    ['Unlimited page sizes.', 'Offset pagination on huge, frequently changing tables.'],
    ['Cap limit values.', 'Prefer cursors for large datasets.'],
    ['Pagination bounds response size.', 'Cursors are stable and efficient.']),

  t('Filtering and Sorting', 'Intermediate',
    'Filtering and sorting let clients narrow and order collection results with query parameters.',
    ['Common patterns: ?status=active&category=books for filters, ?sort=-price,name for sorting (minus for descending) and ?fields=id,title for field selection. Always whitelist allowed fields and map them to safe query code.',
     'Never insert query parameter values or sort fields directly into SQL strings; use parameters and allowlists.'],
    ['http', `GET /api/products?category=books&minPrice=100&sort=-price&limit=10`],
    ['node', `const SORTABLE = { price: "price", name: "name", created: "created_at" };

app.get("/api/products", async (req, res) => {
  const key = String(req.query.sort || "created").replace(/^-/, "");
  const dir = String(req.query.sort || "").startsWith("-") ? "DESC" : "ASC";
  const column = SORTABLE[key] || SORTABLE.created;
  const rows = await db.query(
    "SELECT id, name, price FROM products WHERE category = $1 ORDER BY " + column + " " + dir + " LIMIT 20",
    [req.query.category],
  );
  res.json(rows);
});`],
    'Only price, name and created can be used for sorting; anything else falls back to created.',
    ['Concatenating raw query values into SQL.', 'Allowing sorting on unindexed columns for huge tables.'],
    ['Whitelist fields.', 'Document supported filters.'],
    ['Query params filter and sort.', 'Allowlists prevent injection.']),

  t('Rate Limiting', 'Intermediate',
    'Rate limiting restricts how many requests a client can make in a time window to protect services from abuse and overload.',
    ['Common algorithms: fixed window, sliding window and token bucket. Identify clients by IP, API key or user id, and respond with 429 Too Many Requests plus a Retry-After header.',
     'Apply stricter limits on login, password reset and other sensitive endpoints. In multi-server setups store counters in a shared store such as Redis.'],
    ['http', `HTTP/1.1 429 Too Many Requests
Retry-After: 30
RateLimit-Limit: 100
RateLimit-Remaining: 0`],
    ['node', `import rateLimit from "express-rate-limit";

const apiLimiter = rateLimit({ windowMs: 60_000, limit: 100, standardHeaders: true, legacyHeaders: false });
const loginLimiter = rateLimit({ windowMs: 15 * 60_000, limit: 10 });

app.use("/api", apiLimiter);
app.use("/api/auth/login", loginLimiter);`],
    'After 100 requests per minute the API answers 429; login attempts are limited to 10 per 15 minutes.',
    ['Using per-process memory counters behind several servers.', 'Blocking everyone behind a shared proxy IP.'],
    ['Return Retry-After.', 'Use stricter limits for sensitive routes.'],
    ['429 signals clients to slow down.', 'Limits protect availability.']),

  t('API Versioning', 'Intermediate',
    'API versioning lets you evolve an API without breaking existing clients, commonly through the URL path, headers or query parameters.',
    ['URL versioning (/api/v1/users) is the simplest and most visible. Header-based versioning keeps URLs clean but is harder to test. Add fields without a new version, but breaking changes (removing or renaming fields, changing types) need a new one.',
     'Announce deprecations early, add Deprecation and Sunset headers and keep old versions available for a stated period.'],
    ['text', `/api/v1/users   ->  { "name": "Asha Verma" }
/api/v2/users   ->  { "firstName": "Asha", "lastName": "Verma" }`],
    ['node', `import v1 from "./routes/v1/index.js";
import v2 from "./routes/v2/index.js";

app.use("/api/v1", (req, res, next) => {
  res.set("Deprecation", "true");
  res.set("Sunset", "Wed, 30 Jun 2027 00:00:00 GMT");
  next();
}, v1);
app.use("/api/v2", v2);`],
    'v1 clients keep working and see deprecation headers, while new clients use v2.',
    ['Making breaking changes within a version.', 'Removing versions without notice.'],
    ['Prefer additive changes.', 'Communicate deprecation clearly.'],
    ['Versions protect existing clients.', 'Breaking changes require a new version.']),

  t('API Documentation', 'Intermediate',
    'API documentation explains endpoints, parameters, request and response examples, authentication and error formats so developers can integrate quickly.',
    ['The OpenAPI Specification (formerly Swagger) describes REST APIs in YAML or JSON and powers tools such as Swagger UI, Redoc and code generators. Keeping the spec in the repository and in CI prevents drift between code and docs.',
     'Good docs include a quick start, authentication guide, real examples and a changelog.'],
    ['yaml', `openapi: 3.0.3
info: { title: Todo API, version: 1.0.0 }
paths:
  /todos:
    get:
      summary: List todos
      responses:
        "200": { description: OK }`],
    ['yaml', `paths:
  /todos/{id}:
    get:
      summary: Get a todo
      parameters:
        - name: id
          in: path
          required: true
          schema: { type: integer }
      responses:
        "200":
          description: The todo
          content:
            application/json:
              schema:
                type: object
                properties:
                  id: { type: integer }
                  title: { type: string }
        "404": { description: Todo not found }`],
    'Swagger UI renders an interactive page where the endpoint can be read and tried.',
    ['Docs that are out of date.', 'Documenting only successful responses.'],
    ['Generate or validate docs in CI.', 'Show real request and error examples.'],
    ['OpenAPI describes REST APIs.', 'Docs should be tested like code.']),
];
