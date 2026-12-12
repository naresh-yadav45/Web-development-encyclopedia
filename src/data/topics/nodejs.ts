import { t } from './helper';
import type { RawTopic } from '../../types';

export const nodejs: RawTopic[] = [
  t('Introduction to Node.js', 'Beginner',
    'Node.js is a JavaScript runtime built on Chrome\'s V8 engine that lets you run JavaScript outside the browser, mainly for servers, tools and scripts.',
    ['Node.js provides APIs the browser does not have, such as file system access, networking and process control, and it does not have browser APIs like document or window.',
     'It is well suited to I/O-heavy applications (APIs, real-time apps, tooling) because of its non-blocking, event-driven design. For CPU-heavy work, use worker threads or other services.'],
    ['bash', `node --version
node app.js`],
    ['node', `// app.js
const name = "Node.js";
console.log("Hello from " + name);
console.log("Platform:", process.platform);`],
    'Prints "Hello from Node.js" and the operating system name such as linux, darwin or win32.',
    ['Using browser globals like window in Node.js.', 'Running old unsupported Node versions in production.'],
    ['Use an active LTS version.', 'Pin the engine version in package.json.'],
    ['Node.js runs JavaScript on the server.', 'It adds system APIs and removes browser APIs.']),

  t('Node.js Architecture', 'Intermediate',
    'Node.js uses a single-threaded event loop for JavaScript code, delegating I/O to the operating system and a libuv thread pool.',
    ['When your code starts a file or network operation, Node hands it off and continues running. When the work finishes, a callback is queued for the event loop, so one thread can serve thousands of connections.',
     'CPU-bound code in JavaScript blocks the loop and delays every request. Cluster and worker threads allow using multiple CPU cores.'],
    ['text', `Your JS code (V8)  ->  Node APIs  ->  libuv
                                   ├─ OS async I/O (network)
                                   └─ thread pool (fs, crypto, dns)
Event loop picks completed callbacks and runs them on the main thread.`],
    ['node', `const fs = require("fs");
console.log("1. start");
fs.readFile(__filename, () => console.log("3. file read finished"));
console.log("2. continues without waiting");`],
    `1. start
2. continues without waiting
3. file read finished`,
    ['Running heavy computations on the main thread.', 'Using synchronous fs methods inside request handlers.'],
    ['Keep handlers non-blocking.', 'Use worker threads for CPU-intensive tasks.'],
    ['One thread runs your JavaScript.', 'I/O is delegated and returns via callbacks.']),

  t('V8 Engine', 'Intermediate',
    'V8 is Google\'s open source JavaScript engine, used by Chrome and Node.js, that compiles JavaScript to machine code.',
    ['V8 parses JavaScript, runs it first with an interpreter (Ignition) and then optimizes hot functions with a JIT compiler (TurboFan). It also manages memory with a generational garbage collector.',
     'Node.js wraps V8 with its own APIs. You can inspect memory usage with process.memoryUsage() and tune memory with flags such as --max-old-space-size.'],
    ['bash', `node --v8-options | head
node --max-old-space-size=4096 app.js`],
    ['node', `const used = process.memoryUsage();
console.log("Heap used (MB):", Math.round(used.heapUsed / 1024 / 1024));
console.log("V8 version:", process.versions.v8);`],
    'Prints the current heap usage in megabytes and the V8 version bundled with your Node.js.',
    ['Assuming optimization means every function is fast.', 'Ignoring memory growth in long-running processes.'],
    ['Keep functions monomorphic and predictable.', 'Monitor memory in production.'],
    ['V8 compiles JavaScript with JIT.', 'It handles garbage collection.']),

  t('Event Loop in Node.js', 'Advanced',
    'The Node.js event loop processes work in phases: timers, pending callbacks, poll (I/O), check (setImmediate) and close callbacks, with microtasks in between.',
    ['process.nextTick callbacks run before promise microtasks, and both run before the loop continues to the next phase. setTimeout(0) and setImmediate order can vary from the main module but setImmediate always runs first inside an I/O callback.',
     'Starving the loop with endless nextTick or promise chains blocks I/O.'],
    ['node', `process.nextTick(() => {});       // before promises
Promise.resolve().then(() => {}); // microtask
setTimeout(() => {}, 0);          // timers phase
setImmediate(() => {});           // check phase`],
    ['node', `setTimeout(() => console.log("timeout"), 0);
setImmediate(() => console.log("immediate"));
Promise.resolve().then(() => console.log("promise"));
process.nextTick(() => console.log("nextTick"));
console.log("sync");`],
    `sync
nextTick
promise
timeout   (timeout and immediate may swap)
immediate`,
    ['Relying on timeout versus immediate order in the main module.', 'Recursive nextTick calls that starve I/O.'],
    ['Prefer setImmediate to yield to I/O.', 'Avoid long synchronous loops.'],
    ['nextTick, then promises, then loop phases.', 'Never block the loop.']),

  t('Modules in Node.js', 'Beginner',
    'Node.js organizes code into modules: each file is a module with its own scope, loaded with require (CommonJS) or import (ES modules).',
    ['Built-in modules (fs, path, http), local files and npm packages all use the same loading system. Module code runs once and the result is cached.',
     'Only what you export is visible to other modules. Use module.exports in CommonJS and export in ES modules.'],
    ['node', `// math.js
module.exports = { add: (a, b) => a + b };
// app.js
const { add } = require("./math");`],
    ['node', `// logger.js
function log(msg) { console.log("[app]", msg); }
module.exports = { log };

// index.js
const { log } = require("./logger");
const path = require("path");
log("Running " + path.basename(__filename));`],
    '[app] Running index.js',
    ['Circular dependencies between modules.', 'Forgetting that module code is cached after the first load.'],
    ['Keep modules small and focused.', 'Avoid side effects at import time.'],
    ['Every file is a module.', 'Modules are cached after the first require.']),

  t('CommonJS', 'Intermediate',
    'CommonJS is the original Node.js module system using require() and module.exports, loaded synchronously.',
    ['require is a function that returns the exports of a module, and files have __dirname and __filename variables available. It is dynamic: you can call require inside conditions.',
     'CommonJS is the default for .js files unless package.json sets "type": "module". It cannot use top-level await.'],
    ['node', `const fs = require("fs");
module.exports = { name: "value" };
exports.helper = () => {};`],
    ['node', `// config.js
module.exports = { port: process.env.PORT || 3000 };

// server.js
const config = require("./config");
const os = require("os");
console.log("Port:", config.port, "CPUs:", os.cpus().length > 0);`],
    'Port: 3000 CPUs: true',
    ['Reassigning exports instead of module.exports.', 'Mixing require with import syntax in one file.'],
    ['Use module.exports for single exports.', 'Be consistent within a project.'],
    ['require loads modules synchronously.', 'module.exports defines what a file shares.']),

  t('ES Modules in Node.js', 'Intermediate',
    'Node.js supports the standard import and export syntax when files use the .mjs extension or package.json sets "type": "module".',
    ['ES modules are asynchronous, support top-level await and are always strict mode. Relative imports need full file extensions, and __dirname is replaced by import.meta.url.',
     'You can import CommonJS packages from ESM, but you cannot require() ESM modules in older Node versions.'],
    ['node', `// package.json: { "type": "module" }
import fs from "node:fs/promises";
export const answer = 42;`],
    ['node', `import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const text = await readFile(path.join(__dirname, "data.txt"), "utf8");
console.log(text.length);`],
    'Prints the number of characters in data.txt located next to the script.',
    ['Omitting file extensions in relative imports.', 'Using __dirname directly in ESM.'],
    ['Use the node: prefix for built-in modules.', 'Choose ESM for new projects.'],
    ['ESM uses import and export.', 'import.meta.url replaces __dirname.']),

  t('npm and npx', 'Beginner',
    'npm is Node.js\'s package manager for installing and managing libraries, and npx runs package binaries without installing them globally.',
    ['npm install adds packages to node_modules and records them in package.json and the lock file. dependencies are needed at runtime, devDependencies only for development.',
     'npx downloads and runs a tool once, such as npx create-vite. Always review packages before installing and keep dependencies updated.'],
    ['bash', `npm init -y
npm install express
npm install -D typescript
npm run dev
npx create-vite@latest`],
    ['bash', `npm install lodash        # add a dependency
npm uninstall lodash      # remove it
npm update                # update within semver ranges
npm audit                 # check known vulnerabilities
npm ci                    # clean, reproducible install for CI`],
    'Dependencies appear in package.json, and package-lock.json records exact versions.',
    ['Installing global packages for project dependencies.', 'Deleting the lock file or not committing it.'],
    ['Commit package-lock.json.', 'Use npm ci in CI pipelines.'],
    ['npm manages dependencies.', 'npx runs tools without global installs.']),

  t('package.json', 'Beginner',
    'package.json is the manifest of a Node.js project: its name, version, scripts, dependencies and settings.',
    ['The scripts field defines commands run with npm run. The type field selects CommonJS or ES modules, main and exports define entry points, and engines declares supported Node versions.',
     'Version ranges use semver: ^1.2.3 allows minor and patch updates, ~1.2.3 allows only patch updates.'],
    ['json', `{
  "name": "my-app",
  "version": "1.0.0",
  "type": "module",
  "scripts": { "start": "node server.js" },
  "dependencies": {},
  "devDependencies": {},
  "engines": { "node": ">=20" }
}`],
    ['json', `{
  "name": "notes-api",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "node --watch server.js",
    "start": "node server.js",
    "test": "node --test"
  },
  "dependencies": { "express": "^4.19.2" },
  "engines": { "node": ">=20" }
}`],
    'npm run dev starts the server and restarts it when files change.',
    ['Putting build tools in dependencies instead of devDependencies.', 'Leaving the private field out of apps.'],
    ['Define scripts for common tasks.', 'Set private: true for apps.'],
    ['package.json describes the project.', 'scripts are shortcuts for commands.']),

  t('File System', 'Intermediate',
    'The fs module reads, writes and manages files and directories, with callback, synchronous and promise-based APIs.',
    ['Prefer fs/promises with async/await. Synchronous methods block the event loop and are acceptable only at startup in scripts. Always handle errors such as ENOENT (file not found) and EACCES.',
     'For large files use streams instead of reading everything into memory.'],
    ['node', `import { readFile, writeFile, mkdir } from "node:fs/promises";
await writeFile("a.txt", "hello");
const text = await readFile("a.txt", "utf8");`],
    ['node', `import { readFile, writeFile } from "node:fs/promises";

try {
  await writeFile("notes.txt", "Learn Node.js\\n", "utf8");
  const content = await readFile("notes.txt", "utf8");
  console.log(content.trim());
  await readFile("missing.txt", "utf8");
} catch (err) {
  console.log("Error code:", err.code);
}`],
    `Learn Node.js
Error code: ENOENT`,
    ['Using readFileSync in request handlers.', 'Not handling missing files.'],
    ['Use fs/promises.', 'Stream large files.'],
    ['fs works with files and folders.', 'Prefer the promise API.']),

  t('Path Module', 'Beginner',
    'The path module builds and parses file paths in a way that works on every operating system.',
    ['path.join combines segments with the correct separator, path.resolve creates an absolute path and path.basename, extname and dirname extract parts. Never build paths by string concatenation.',
     'When serving user-provided filenames, normalize and verify paths to prevent directory traversal attacks.'],
    ['node', `const path = require("path");
path.join("a", "b", "c.txt");
path.resolve("src");
path.extname("file.js");`],
    ['node', `const path = require("path");
const file = path.join("uploads", "images", "photo.png");
console.log(path.basename(file));
console.log(path.extname(file));
console.log(path.dirname(file).split(path.sep).join("/"));`],
    `photo.png
.png
uploads/images`,
    ['Concatenating paths with slashes.', 'Using user input in paths without checks.'],
    ['Use path.join and path.resolve.', 'Check that resolved paths stay inside the intended folder.'],
    ['path handles OS differences.', 'Never trust user-provided paths.']),

  t('HTTP Module', 'Intermediate',
    'The built-in http module creates web servers and makes HTTP requests without any framework.',
    ['http.createServer takes a handler receiving request and response objects. You must set status code and headers and call response.end(). Frameworks such as Express add routing and parsing on top of this.',
     'Understanding the raw module explains what frameworks do: parse the URL and method, read the body stream and write a response.'],
    ['node', `import http from "node:http";
const server = http.createServer((req, res) => {
  res.end("ok");
});
server.listen(3000);`],
    ['node', `import http from "node:http";

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok" }));
  }
  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Not found");
});
server.listen(3000, () => console.log("http://localhost:3000"));`],
    'GET /health returns {"status":"ok"}; any other path returns 404 Not found.',
    ['Forgetting res.end(), so the request hangs.', 'Not setting Content-Type.'],
    ['Use a framework for real applications.', 'Always end the response.'],
    ['http servers get req and res.', 'Frameworks wrap this module.']),

  t('Events in Node.js', 'Intermediate',
    'The events module provides EventEmitter, the foundation of Node.js\'s event-driven design.',
    ['An emitter registers listeners with on and triggers them with emit. once registers a listener that runs only one time, and removeListener cleans up. Many core objects (streams, servers) are emitters.',
     'Emitting an error event with no listener throws and can crash the process, so always add an error listener.'],
    ['node', `import { EventEmitter } from "node:events";
const bus = new EventEmitter();
bus.on("event", (data) => {});
bus.emit("event", payload);`],
    ['node', `import { EventEmitter } from "node:events";

class Orders extends EventEmitter {}
const orders = new Orders();
orders.on("created", (id) => console.log("Email sent for order", id));
orders.on("created", (id) => console.log("Stock updated for order", id));
orders.on("error", (err) => console.log("Handled:", err.message));
orders.emit("created", 101);
orders.emit("error", new Error("payment failed"));`],
    `Email sent for order 101
Stock updated for order 101
Handled: payment failed`,
    ['Leaving out the error listener.', 'Adding listeners repeatedly and leaking memory.'],
    ['Remove listeners you no longer need.', 'Always handle error events.'],
    ['EventEmitter implements the observer pattern.', 'Listeners run synchronously in registration order.']),

  t('Streams', 'Advanced',
    'Streams process data piece by piece instead of loading it all into memory, and come as readable, writable, duplex and transform streams.',
    ['Streams keep memory use low for large files and enable processing while data is still arriving. pipeline() connects streams and handles errors and cleanup correctly.',
     'Backpressure is the mechanism that slows a fast producer down when the consumer is slow. pipe and pipeline handle it for you.'],
    ['node', `import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
await pipeline(createReadStream("in.txt"), createWriteStream("out.txt"));`],
    ['node', `import { createReadStream, createWriteStream } from "node:fs";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

const upper = new Transform({
  transform(chunk, _enc, cb) { cb(null, chunk.toString().toUpperCase()); },
});
await pipeline(createReadStream("input.txt"), upper, createWriteStream("output.txt"));
console.log("done");`],
    'output.txt contains the uppercase version of input.txt, processed chunk by chunk, then "done" is printed.',
    ['Reading huge files with readFile.', 'Using pipe without error handling.'],
    ['Use stream.pipeline.', 'Stream HTTP responses for large downloads.'],
    ['Streams handle data in chunks.', 'pipeline manages errors and backpressure.']),

  t('Buffers', 'Intermediate',
    'A Buffer is a fixed-size chunk of raw binary memory used to handle bytes such as files, network data and encodings.',
    ['Buffers hold bytes and convert to and from strings with encodings like utf8, hex and base64. Buffer.from creates buffers, and Buffer.alloc creates zero-filled ones.',
     'Never use the deprecated new Buffer(). Buffer.allocUnsafe is faster but may contain old memory, so only use it when you overwrite every byte.'],
    ['node', `const buf = Buffer.from("Hello", "utf8");
buf.toString("hex");
buf.toString("base64");`],
    ['node', `const buf = Buffer.from("Hi!", "utf8");
console.log(buf.length);
console.log(buf.toString("hex"));
console.log(buf.toString("base64"));
console.log(Buffer.from("SGkh", "base64").toString());`],
    `3
486921
SGkh
Hi!`,
    ['Using new Buffer().', 'Assuming string length equals byte length for non-ASCII text.'],
    ['Use Buffer.from and Buffer.alloc.', 'Specify encodings explicitly.'],
    ['Buffers are raw bytes.', 'String length and byte length can differ.']),

  t('Environment Variables in Node.js', 'Beginner',
    'Environment variables configure an app per environment and are read from process.env.',
    ['All values are strings. Use a .env file for local development, loaded with node --env-file=.env or a library such as dotenv, and real environment variables in production.',
     'Validate required variables at startup so a missing value fails fast. Never log secrets or commit .env files.'],
    ['bash', `# .env
PORT=3000
DATABASE_URL=postgres://user:pass@localhost/db`],
    ['node', `// run: node --env-file=.env server.js
const port = Number(process.env.PORT ?? 3000);
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required");
}
console.log("Starting on port", port);`],
    'Prints "Starting on port 3000", or throws when DATABASE_URL is missing.',
    ['Committing .env files.', 'Forgetting that every value is a string.'],
    ['Validate configuration at startup.', 'Provide an .env.example without secrets.'],
    ['process.env holds configuration.', 'Values are strings.']),

  t('Error Handling in Node.js', 'Intermediate',
    'Node.js errors are handled with try/catch for async/await, error-first callbacks and event listeners, plus process-level handlers as a last resort.',
    ['Distinguish operational errors (bad input, network failure) that you handle from programmer errors (bugs) that should be fixed. Always handle promise rejections.',
     'process.on("uncaughtException") and "unhandledRejection" should log and shut down gracefully, not keep the app running in an unknown state.'],
    ['node', `try { await doWork(); } catch (err) { /* handle */ }
process.on("unhandledRejection", (reason) => { /* log, exit */ });`],
    ['node', `class AppError extends Error {
  constructor(message, status = 500) { super(message); this.status = status; }
}
async function findUser(id) {
  if (id !== 1) throw new AppError("User not found", 404);
  return { id, name: "Asha" };
}
try { await findUser(2); }
catch (e) { console.log(e.status, e.message); }`],
    '404 User not found',
    ['Ignoring promise rejections.', 'Continuing after an uncaught exception.'],
    ['Use custom error classes with status codes.', 'Log errors with context and exit cleanly on fatal ones.'],
    ['Handle operational errors, fix programmer errors.', 'Do not continue after unknown failures.']),

  t('Async Programming in Node.js', 'Intermediate',
    'Node.js is built around asynchronous programming through callbacks, promises and async/await, which keep the event loop free.',
    ['Prefer promise-based APIs and async/await. util.promisify converts callback functions to promises. Run independent operations concurrently with Promise.all, and cap concurrency when handling many items.',
     'Sequential awaits in a loop are slow for independent work, while unlimited parallel calls can overload a database or API.'],
    ['node', `import { setTimeout as sleep } from "node:timers/promises";
await sleep(100);
await Promise.all([taskA(), taskB()]);`],
    ['node', `import { setTimeout as sleep } from "node:timers/promises";

async function task(name, ms) { await sleep(ms); return name; }

console.time("parallel");
const results = await Promise.all([task("A", 100), task("B", 100), task("C", 100)]);
console.timeEnd("parallel");   // about 100ms, not 300ms
console.log(results);`],
    `parallel: ~100ms
[ 'A', 'B', 'C' ]`,
    ['Awaiting independent tasks one by one.', 'Starting thousands of simultaneous requests.'],
    ['Use Promise.all for independent work.', 'Limit concurrency with a queue or p-limit.'],
    ['Use async/await with promises.', 'Parallelize, but cap concurrency.']),

  t('Node.js Best Practices', 'Intermediate',
    'Node.js best practices cover project structure, configuration, security, error handling, logging and testing for production-ready services.',
    ['Separate concerns into routes, controllers, services and data access. Keep configuration in the environment, use a structured logger and run linting and tests in CI.',
     'Keep dependencies updated with npm audit, set secure HTTP headers, validate all input, avoid blocking the event loop and shut down gracefully on SIGTERM.'],
    ['node', `process.on("SIGTERM", () => {
  server.close(() => process.exit(0));
});`],
    ['node', `import http from "node:http";

const server = http.createServer((req, res) => res.end("ok"));
server.listen(3000);

function shutdown(signal) {
  console.log(signal + " received, closing server");
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10_000).unref();
}
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));`],
    'On Ctrl+C or a container stop signal the server finishes in-flight requests before the process exits.',
    ['Running as root in containers.', 'Hard-coding configuration and secrets.'],
    ['Handle shutdown signals.', 'Automate tests, linting and dependency audits.'],
    ['Structure, configure and secure your code.', 'Shut down gracefully.']),
];
