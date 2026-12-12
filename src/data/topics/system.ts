import { t } from './helper';
import type { RawTopic } from '../../types';

export const system: RawTopic[] = [
  t('Introduction to System Design', 'Beginner',
    'System design is the process of defining the architecture, components and data flow of a system so it meets functional needs and qualities such as scalability, availability and reliability.',
    ['A good approach: clarify requirements (features, users, scale), estimate load, sketch a simple design, identify bottlenecks and improve step by step. Every choice involves trade-offs, so state them explicitly.',
     'Start simple. A single server with a database serves many products. Add complexity only when measurements or requirements demand it.'],
    ['text', `1. Requirements     what must it do? how many users?
2. Estimates        requests per second, data size
3. High-level design clients, servers, database, cache
4. Deep dive        data model, APIs, bottlenecks
5. Trade-offs       cost, consistency, complexity`],
    ['javascript', `// back-of-the-envelope estimate
const dailyUsers = 100_000;
const requestsPerUser = 20;
const secondsPerDay = 86_400;
const avgRps = (dailyUsers * requestsPerUser) / secondsPerDay;
console.log("Average requests per second:", Math.round(avgRps));
console.log("Peak (x5):", Math.round(avgRps * 5));`],
    `Average requests per second: 23
Peak (x5): 116`,
    ['Designing for millions of users on day one.', 'Ignoring requirements and jumping to tools.'],
    ['Clarify requirements first.', 'State trade-offs openly.'],
    ['Design starts with requirements and estimates.', 'Begin simple, evolve with evidence.']),

  t('Client-Server Architecture in System Design', 'Beginner',
    'At scale, client-server architecture adds layers between clients and the database: DNS, CDN, load balancers, application servers, caches and storage.',
    ['A typical web request flows from the browser through DNS and a CDN to a load balancer, then to one of several stateless application servers, which read from a cache or database. Stateless servers can be added or removed freely.',
     'Separating tiers (presentation, application, data) lets each scale and fail independently.'],
    ['text', `Browser -> DNS -> CDN -> Load balancer -> App servers (stateless)
                                        |             |
                                      Cache        Database (primary + replicas)`],
    ['node', `// stateless: no per-user data in server memory
app.get("/api/cart", requireAuth, async (req, res) => {
  const cart = await cache.get("cart:" + req.user.id) ?? await db.carts.findByUser(req.user.id);
  res.json(cart);
});`],
    'Any app server can answer the request because state lives in the cache and database.',
    ['Keeping user sessions in a single server\'s memory.', 'Making one component a single point of failure.'],
    ['Keep app servers stateless.', 'Remove single points of failure.'],
    ['Layers scale independently.', 'Stateless servers are easy to replicate.']),

  t('Monolithic vs Microservices', 'Intermediate',
    'A monolith is one deployable application containing all features, while microservices split features into small independently deployable services.',
    ['Monoliths are simpler to build, test and deploy and are an excellent start for most teams. Microservices allow independent scaling and team autonomy, but add network failures, distributed data, deployment and observability complexity.',
     'A modular monolith with clear boundaries is a good middle path, and services can be extracted later when needed.'],
    ['text', `Monolith       : [ UI | Orders | Payments | Users ] -> one database
Microservices  : [Orders] [Payments] [Users] -> each owns its data, talk over APIs/events`],
    ['node', `// modular monolith: clear boundaries inside one codebase
// src/modules/orders/index.js
export async function createOrder(userId, items) { /* uses payments through its public API */ }
// src/modules/payments/index.js
export async function charge(userId, amount) { /* only this module touches payment tables */ }`],
    'Modules talk only through public functions, so they could later become separate services.',
    ['Adopting microservices for a tiny team and product.', 'Services sharing one database tables directly.'],
    ['Start with a modular monolith.', 'Extract services around real boundaries.'],
    ['Monolith simplicity versus microservice flexibility.', 'Distributed systems add complexity.']),

  t('Load Balancing', 'Intermediate',
    'A load balancer distributes incoming traffic across multiple servers to improve capacity, availability and fault tolerance.',
    ['Algorithms include round robin, least connections and IP hash. Health checks remove failed servers from rotation automatically. Layer 4 balancers route by IP and port, layer 7 balancers route by HTTP details such as path and headers.',
     'The load balancer itself must not be a single point of failure, so providers run it redundantly. Servers must be stateless or use shared session storage.'],
    ['text', `                 +--> Server A
Clients -> LB ---+--> Server B   (health checks every few seconds)
                 +--> Server C (unhealthy: removed)`],
    ['text', `# nginx.conf (layer 7)
upstream app {
    least_conn;
    server 10.0.0.11:3000;
    server 10.0.0.12:3000;
    server 10.0.0.13:3000 backup;
}
server {
    listen 80;
    location / { proxy_pass http://app; }
}`],
    'Requests go to the server with the fewest active connections; the backup is used only when others fail.',
    ['Sticky sessions that hide statefulness problems.', 'No health checks.'],
    ['Use health checks.', 'Make servers stateless.'],
    ['Load balancers spread traffic and remove failed servers.', 'Choose an algorithm for your workload.']),

  t('Caching', 'Intermediate',
    'Caching stores frequently used data in a faster layer, such as memory, to reduce latency and database load.',
    ['Layers: browser cache, CDN, application cache (Redis, Memcached) and database cache. Strategies include cache-aside (app checks cache, then database), write-through and write-back. Every cache needs an expiry (TTL) and an invalidation plan.',
     'Cache stampedes happen when many requests miss at once after expiry. Use jittered TTLs or locking to prevent them. Never cache private data in shared caches without keying it by user.'],
    ['node', `async function getProduct(id) {
  const key = "product:" + id;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);
  const product = await db.products.findById(id);
  await redis.set(key, JSON.stringify(product), { EX: 300 });
  return product;
}`],
    ['node', `async function updateProduct(id, data) {
  await db.products.update(id, data);
  await redis.del("product:" + id);   // invalidate on write
}`],
    'Reads are served from Redis for five minutes; updates delete the cached copy so readers see fresh data.',
    ['Caching without an invalidation strategy.', 'Caching user-specific responses publicly.'],
    ['Set TTLs and invalidate on writes.', 'Measure hit rate.'],
    ['Cache-aside is the common pattern.', 'Cache invalidation is the hard part, so plan it up front.']),

  t('Database Scaling', 'Advanced',
    'Database scaling grows capacity through indexing and query tuning, read replicas, partitioning and sharding, or choosing a different data store.',
    ['Order of attack: fix slow queries and add indexes, add caching, scale vertically, add read replicas for read-heavy loads (accepting replication lag), partition large tables and finally shard by a key across multiple databases.',
     'Sharding brings complexity: cross-shard joins, rebalancing and transactions across shards. Pick a shard key with even distribution and avoid hot spots.'],
    ['text', `Writes -> Primary --replicates--> Replica 1 (reads)
                         \\--> Replica 2 (reads)

Sharding: user_id % 4 -> shard 0 | shard 1 | shard 2 | shard 3`],
    ['node', `const shards = [dbA, dbB, dbC, dbD];
const shardFor = (userId) => shards[userId % shards.length];

async function getOrders(userId) {
  return shardFor(userId).query("SELECT * FROM orders WHERE user_id = $1", [userId]);
}`],
    'Each user\'s orders live on one shard, so queries by user touch only one database.',
    ['Sharding before trying indexes and replicas.', 'Choosing a shard key that causes hot spots.'],
    ['Optimize queries first.', 'Plan for replication lag.'],
    ['Scale reads with replicas, writes with sharding.', 'Sharding is a last resort.']),

  t('Horizontal vs Vertical Scaling', 'Beginner',
    'Vertical scaling adds power (CPU, RAM) to one machine, while horizontal scaling adds more machines.',
    ['Vertical scaling is simple and needs no code changes but has a hardware limit and a single point of failure. Horizontal scaling offers near-unlimited growth and redundancy but requires stateless design, load balancing and data distribution.',
     'Most systems start vertical, then go horizontal for the stateless application tier first and databases later.'],
    ['text', `Vertical   : 2 CPU/4 GB  ->  16 CPU/64 GB     (bigger machine)
Horizontal : 1 server      ->  8 servers + load balancer (more machines)`],
    ['text', `# horizontal scaling for the app tier (Kubernetes example)
kubectl scale deployment web --replicas=5
kubectl autoscale deployment web --min=2 --max=10 --cpu-percent=70`],
    'The deployment runs five replicas, and autoscaling adjusts between two and ten based on CPU.',
    ['Scaling horizontally with stateful servers.', 'Ignoring that the database may become the bottleneck.'],
    ['Make the app tier stateless.', 'Find the real bottleneck before scaling.'],
    ['Vertical = bigger, horizontal = more.', 'Horizontal scaling needs stateless design.']),

  t('CDN', 'Intermediate',
    'A Content Delivery Network (CDN) is a globally distributed set of servers that caches and serves content from locations close to users.',
    ['CDNs serve static assets (images, JS, CSS, video) with low latency, reduce load on your origin and absorb traffic spikes and some attacks. Cache-Control headers and file-name hashing control caching and invalidation.',
     'Many CDNs also cache API responses, terminate TLS and run edge functions.'],
    ['http', `Cache-Control: public, max-age=31536000, immutable   # hashed assets
Cache-Control: no-cache                                # index.html`],
    ['node', `import express from "express";
app.use("/assets", express.static("dist/assets", { maxAge: "1y", immutable: true }));
app.get("*", (req, res) => {
  res.set("Cache-Control", "no-cache");
  res.sendFile("index.html", { root: "dist" });
});`],
    'Hashed assets are cached for a year by the CDN and browsers, while index.html is always revalidated.',
    ['Long caching of files that are not hashed.', 'Caching personalized responses at the edge.'],
    ['Hash asset filenames.', 'Use no-cache for HTML entry points.'],
    ['CDNs serve content near users.', 'Cache headers decide behavior.']),

  t('Message Queues', 'Advanced',
    'A message queue lets services communicate asynchronously: producers publish messages and consumers process them later, decoupling and smoothing load.',
    ['Use queues for slow or unreliable work (emails, image processing, payments webhooks), to absorb spikes and to retry failures. Examples: RabbitMQ, Amazon SQS, Kafka (a distributed log), Redis-based queues such as BullMQ.',
     'Design consumers to be idempotent because messages can be delivered more than once, and send repeatedly failing messages to a dead-letter queue.'],
    ['text', `API -> [ Queue ] -> Worker 1
                  \\-> Worker 2   (retry failures, dead-letter after N attempts)`],
    ['node', `import { Queue, Worker } from "bullmq";
const connection = { host: "127.0.0.1", port: 6379 };

const emailQueue = new Queue("emails", { connection });
await emailQueue.add("welcome", { userId: 7 }, { attempts: 3, backoff: { type: "exponential", delay: 1000 } });

new Worker("emails", async (job) => {
  await sendWelcomeEmail(job.data.userId);   // must be safe to run twice
}, { connection });`],
    'The signup request returns immediately while a worker sends the email, retrying up to three times.',
    ['Non-idempotent consumers.', 'No limit or dead-letter handling for failing messages.'],
    ['Make handlers idempotent.', 'Monitor queue depth and failures.'],
    ['Queues decouple producers and consumers.', 'Expect duplicate deliveries.']),

  t('Scalability', 'Intermediate',
    'Scalability is a system\'s ability to handle growing load by adding resources without a redesign or a loss of performance.',
    ['Scalable designs use stateless services, caching, asynchronous processing, efficient queries and partitioned data. Measure with load tests and watch latency percentiles (p95, p99), not only averages.',
     'Identify the bottleneck before optimizing: CPU, memory, network, disk I/O or the database. Amdahl\'s law reminds us that the serial part limits the gain.'],
    ['text', `Throughput (requests/s) and latency (p95, p99) under increasing load
Find the knee: where latency starts to climb sharply -> that is the bottleneck`],
    ['bash', `# simple load test with autocannon
npx autocannon -c 50 -d 20 http://localhost:3000/api/products`],
    'The report lists requests per second and latency percentiles for 50 connections over 20 seconds.',
    ['Optimizing without measuring.', 'Looking only at average latency.'],
    ['Load test realistic scenarios.', 'Track percentiles.'],
    ['Scale by removing bottlenecks.', 'Measure before optimizing.']),

  t('Availability', 'Intermediate',
    'Availability is the percentage of time a system is operational and reachable, often expressed in "nines" such as 99.9%.',
    ['99.9% allows about 8.8 hours of downtime per year, 99.99% about 53 minutes. Higher availability requires redundancy across servers and zones, health checks, automatic failover and tested recovery procedures.',
     'Availability is often measured with SLIs (what you measure), SLOs (targets) and SLAs (contracts with penalties).'],
    ['javascript', `const minutesPerYear = 365 * 24 * 60;
for (const target of [99, 99.9, 99.99]) {
  const downtime = minutesPerYear * (1 - target / 100);
  console.log(target + "% -> " + Math.round(downtime) + " minutes of downtime per year");
}`],
    ['text', `Redundancy: 2+ instances per tier across zones
Failover  : health check fails -> traffic moves automatically
Recovery  : backups tested, runbooks written`],
    `99% -> 5256 minutes of downtime per year
99.9% -> 526 minutes of downtime per year
99.99% -> 53 minutes of downtime per year`,
    ['Single instances and single zones.', 'Untested failover procedures.'],
    ['Eliminate single points of failure.', 'Rehearse failure scenarios.'],
    ['Availability is measured in nines.', 'Redundancy and failover provide it.']),

  t('Reliability', 'Intermediate',
    'Reliability is the ability of a system to behave correctly and consistently over time, even when components fail.',
    ['Techniques: retries with exponential backoff and jitter, timeouts, circuit breakers, idempotent operations, graceful degradation, backups and chaos testing. Failures are normal in distributed systems, so design for them.',
     'Reliability differs from availability: a system can be up but return wrong data. Add monitoring, alerts and post-incident reviews.'],
    ['node', `async function withRetry(fn, attempts = 4) {
  for (let i = 0; i < attempts; i++) {
    try { return await fn(); }
    catch (err) {
      if (i === attempts - 1) throw err;
      const delay = Math.min(2000, 100 * 2 ** i) * (0.5 + Math.random() / 2);  // backoff + jitter
      await new Promise((r) => setTimeout(r, delay));
    }
  }
}
const data = await withRetry(() => fetch("https://api.example.com/data").then((r) => r.json()));`],
    ['node', `const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), 3000);   // timeout
try {
  const res = await fetch("https://api.example.com/data", { signal: controller.signal });
} finally {
  clearTimeout(timer);
}`],
    'Transient failures are retried with growing delays, and slow calls are cut off after three seconds.',
    ['Retrying immediately in a tight loop.', 'Retrying non-idempotent operations blindly.'],
    ['Set timeouts on every network call.', 'Use backoff with jitter.'],
    ['Reliability means correct behavior despite failures.', 'Retries need backoff and idempotency.']),

  t('Basic URL Shortener Design', 'Intermediate',
    'A URL shortener maps a long URL to a short code and redirects visitors; it is a classic system design exercise covering APIs, data model, id generation and caching.',
    ['API: POST /api/links with a long URL returns a short code, and GET /:code responds with a 301 or 302 redirect. Store (code, longUrl, createdAt, ownerId). Generate codes by encoding an auto-increment id in base62 or by using random codes with a uniqueness check.',
     'Reads vastly outnumber writes, so cache hot codes in Redis, put an index or primary key on code and consider a CDN. Add rate limiting, URL validation to block malicious targets and analytics via an asynchronous queue.'],
    ['text', `POST /api/links {url} -> {code: "aZ3k9"}
GET  /aZ3k9              -> 302 Location: https://long.example.com/...

Table links(code PK, long_url, created_at, owner_id)
7 chars of base62 = 62^7 = 3.5 trillion codes`],
    ['javascript', `const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
function toBase62(n) {
  let out = "";
  do { out = ALPHABET[n % 62] + out; n = Math.floor(n / 62); } while (n > 0);
  return out;
}
console.log(toBase62(125), toBase62(1000000), toBase62(3521614606207));`],
    '21 4c92 zzzzzzz',
    ['Using sequential ids that are easy to enumerate.', 'Redirecting to unvalidated URLs.'],
    ['Cache popular codes.', 'Validate and rate-limit link creation.'],
    ['Encode ids with base62.', 'Reads dominate, so cache them.']),

  t('Basic E-commerce Architecture', 'Intermediate',
    'A basic e-commerce system has a storefront, a catalog, a cart, checkout and payments, orders and inventory, backed by a relational database and a few supporting services.',
    ['Core data: users, products, carts, orders and order items, payments and inventory. Use transactions to create orders and reduce stock atomically, and use a payment provider (Stripe, Razorpay) so card data never touches your servers.',
     'Add search for the catalog, a CDN for images, a queue for emails and fulfillment, idempotency keys for payment requests and webhooks that update order status. Cache the catalog, but read stock from the database at checkout.'],
    ['text', `Browser -> CDN (images, JS) -> Web/API servers -> PostgreSQL (orders, stock)
                                      |-> Redis (catalog cache, sessions)
                                      |-> Search index (products)
                                      |-> Queue -> Workers (email, fulfillment)
                                      |-> Payment provider (hosted checkout + webhooks)`],
    ['sql', `BEGIN;
UPDATE inventory SET stock = stock - 2 WHERE product_id = 10 AND stock >= 2;   -- must affect 1 row
INSERT INTO orders (user_id, status, total) VALUES (7, 'pending_payment', 1998) RETURNING id;
INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (101, 10, 2, 999);
COMMIT;`],
    'Stock reduction, the order and its items are created together or not at all.',
    ['Checking stock and updating it in separate, non-atomic steps.', 'Handling card numbers on your own server.'],
    ['Use payment provider hosted checkout.', 'Make payment and order updates idempotent.'],
    ['Transactions keep orders and stock consistent.', 'Delegate payments to a provider.']),
];
