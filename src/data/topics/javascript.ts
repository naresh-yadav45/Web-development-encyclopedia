import { t } from './helper';
import type { RawTopic } from '../../types';

export const javascript: RawTopic[] = [
  t('Introduction to JavaScript', 'Beginner',
    'JavaScript is the programming language of the web: a dynamic, interpreted language that runs in browsers and, through Node.js, on servers.',
    ['JavaScript adds behavior to pages: reacting to clicks, updating the DOM, fetching data and validating input. It is single-threaded and uses an event loop to handle asynchronous work.',
     'You can run JavaScript in the browser console, in a script tag or in Node.js. The language is standardized as ECMAScript, with a new edition every year.'],
    ['javascript', `console.log("Hello, world!");`],
    ['javascript', `const name = "Web Developer";
console.log("Hello, " + name + "!");
console.log(2 + 3);`],
    `Hello, Web Developer!
5`,
    ['Confusing JavaScript with Java, which is a different language.', 'Placing scripts in the head without defer so the DOM is not ready.'],
    ['Use defer or type="module" on script tags.', 'Open the console often and log values while learning.'],
    ['JavaScript makes pages interactive.', 'It runs in browsers and in Node.js.']),

  t('Variables', 'Beginner',
    'Variables store values; JavaScript declares them with let, const and the older var.',
    ['const declares a binding that cannot be reassigned (objects it points to can still change), let declares a reassignable block-scoped variable, and var is function-scoped and hoisted, so avoid it in new code.',
     'Names are case-sensitive, use camelCase by convention and cannot start with a digit. Prefer const by default and switch to let only when you need to reassign.'],
    ['javascript', `const PI = 3.14159;
let counter = 0;
counter = counter + 1;`],
    ['javascript', `const user = { name: "Asha" };
user.name = "Ravi";      // allowed: object is mutable
let score = 10;
score += 5;
console.log(user.name, score);`],
    'Ravi 15',
    ['Trying to reassign a const variable.', 'Declaring variables with var and leaking them to the function scope.'],
    ['Default to const.', 'Use descriptive names like totalPrice instead of tp.'],
    ['const for constants, let for changing values.', 'Avoid var.']),

  t('Data Types', 'Beginner',
    'JavaScript has seven primitive types (string, number, bigint, boolean, undefined, null, symbol) and objects.',
    ['Primitives are immutable values compared by value, whereas objects (including arrays and functions) are compared by reference. typeof reports the type, but typeof null famously returns "object".',
     'Numbers are 64-bit floating point, so 0.1 + 0.2 is not exactly 0.3. Use BigInt for very large integers and Number.isNaN() to detect NaN.'],
    ['javascript', `typeof "text"      // "string"
typeof 42          // "number"
typeof undefined   // "undefined"`],
    ['javascript', `console.log(typeof "hi", typeof 42, typeof true);
console.log(typeof null, typeof [], typeof {});
console.log(0.1 + 0.2 === 0.3);
console.log(Number.isNaN(NaN));`],
    `string number boolean
object object object
false
true`,
    ['Assuming typeof null === "null".', 'Comparing floating point numbers with ===.'],
    ['Use Array.isArray to detect arrays.', 'Use integers in cents for money values.'],
    ['Primitives are immutable, objects are references.', 'Floating point has rounding error.']),

  t('Operators', 'Beginner',
    'Operators perform arithmetic, comparison, logic and assignment, and include modern helpers like ?? and ?. for safe defaults.',
    ['Always use strict equality (===) because == performs type coercion with surprising results. Logical operators && and || short-circuit and return one of their operands, not necessarily a boolean.',
     'The nullish coalescing operator ?? falls back only for null and undefined, while || falls back for any falsy value such as 0 or an empty string.'],
    ['javascript', `a === b      a !== b
a && b       a || b       !a
a ?? b       obj?.prop`],
    ['javascript', `console.log(5 == "5", 5 === "5");
console.log(0 || 10, 0 ?? 10);
const user = null;
console.log(user?.name);
console.log(7 % 3, 2 ** 3);`],
    `true false
10 0
undefined
1 8`,
    ['Using == and trusting implicit coercion.', 'Using || for defaults when 0 or "" are valid values.'],
    ['Prefer === and !==.', 'Use ?? for defaults and ?. for optional access.'],
    ['=== avoids coercion surprises.', '?? treats only null and undefined as missing.']),

  t('Conditional Statements', 'Beginner',
    'Conditionals run different code depending on whether a condition is truthy: if, else if, else, switch and the ternary operator.',
    ['Falsy values are false, 0, "", null, undefined, NaN and 0n; everything else is truthy. The ternary operator condition ? a : b is an expression, so it can be used inside templates and JSX.',
     'switch compares with strict equality and needs break to avoid falling through. For complex branching, early returns keep code flat and readable.'],
    ['javascript', `if (condition) { } else if (other) { } else { }
const result = condition ? "yes" : "no";`],
    ['javascript', `function grade(score) {
  if (score >= 90) return "A";
  if (score >= 75) return "B";
  return "C";
}
console.log(grade(95), grade(80), grade(40));
const age = 20;
console.log(age >= 18 ? "adult" : "minor");`],
    `A B C
adult`,
    ['Forgetting break in switch cases.', 'Deeply nested if statements instead of early returns.'],
    ['Use early returns to reduce nesting.', 'Keep ternaries simple and never nest more than one.'],
    ['Conditions are evaluated as truthy or falsy.', 'Ternary is an expression, if is a statement.']),

  t('Loops', 'Beginner',
    'Loops repeat code: for, while, do...while, for...of (iterables) and for...in (object keys).',
    ['Use for...of to iterate values of arrays, strings, Maps and Sets, and for...in only for enumerable object keys. break exits a loop and continue skips to the next iteration.',
     'Array methods like map, filter and forEach are often clearer than manual loops, but loops are still useful when you need early exits or async awaiting in sequence.'],
    ['javascript', `for (let i = 0; i < n; i++) { }
for (const item of list) { }
while (condition) { }`],
    ['javascript', `for (let i = 1; i <= 3; i++) console.log("Round", i);
for (const letter of "abc") console.log(letter);
const stock = { apples: 3, pears: 0 };
for (const key in stock) console.log(key, stock[key]);`],
    `Round 1
Round 2
Round 3
a
b
c
apples 3
pears 0`,
    ['Off-by-one errors in loop conditions.', 'Using for...in on arrays, which iterates string indexes.'],
    ['Use for...of for arrays.', 'Avoid mutating the collection you iterate.'],
    ['for...of iterates values, for...in iterates keys.', 'Choose array methods when they express intent better.']),

  t('Functions', 'Beginner',
    'A function is a reusable block of code that can accept parameters and return a value.',
    ['Functions are first-class values: they can be stored in variables, passed as arguments and returned from other functions. Declarations are hoisted, expressions are not.',
     'Parameters can have default values and rest parameters collect extra arguments. A function without a return statement returns undefined.'],
    ['javascript', `function name(param1, param2 = "default") {
  return param1 + param2;
}`],
    ['javascript', `function greet(name = "friend", ...extras) {
  return "Hi " + name + " (" + extras.length + " extras)";
}
console.log(greet());
console.log(greet("Asha", 1, 2));`],
    `Hi friend (0 extras)
Hi Asha (2 extras)`,
    ['Forgetting to return a value.', 'Mutating arguments that are objects without meaning to.'],
    ['Keep functions small and single-purpose.', 'Use default parameters instead of manual checks.'],
    ['Functions are values.', 'Default and rest parameters make signatures flexible.']),

  t('Arrow Functions', 'Beginner',
    'Arrow functions are a shorter function syntax that also keeps the surrounding value of this.',
    ['(a, b) => a + b returns the expression implicitly; use braces and return for multiple statements. A single parameter does not need parentheses, and an object literal return needs extra parentheses.',
     'Arrow functions have no own this, arguments or prototype, so they are ideal for callbacks but not for object methods or constructors.'],
    ['javascript', `const add = (a, b) => a + b;
const square = x => x * x;
const makeUser = name => ({ name });`],
    ['javascript', `const nums = [1, 2, 3];
console.log(nums.map(n => n * 2));
const counter = {
  count: 0,
  start() { setTimeout(() => { this.count++; console.log(this.count); }, 0); },
};
counter.start();`],
    `[ 2, 4, 6 ]
1`,
    ['Using arrows for object methods that rely on this.', 'Forgetting parentheses when returning an object literal.'],
    ['Use arrows for callbacks.', 'Use regular functions when you need your own this.'],
    ['Arrows are concise and inherit this lexically.', 'They cannot be used as constructors.']),

  t('Arrays', 'Beginner',
    'Arrays are ordered, zero-indexed lists that can hold values of any type.',
    ['Arrays are objects with a length property. You can add and remove items with push, pop, shift and unshift, and copy with slice or the spread operator. splice mutates the array while slice does not.',
     'Use Array.isArray to detect arrays, at() for negative indexes and includes() to check membership.'],
    ['javascript', `const list = [1, 2, 3];
list.push(4);
list[0];
list.length;`],
    ['javascript', `const fruits = ["apple", "banana"];
fruits.push("cherry");
console.log(fruits.length, fruits.at(-1));
console.log(fruits.includes("banana"));
console.log(fruits.slice(1));`],
    `3 cherry
true
[ 'banana', 'cherry' ]`,
    ['Confusing splice (mutates) with slice (copies).', 'Using delete on array items, which leaves holes.'],
    ['Prefer immutable updates in React code.', 'Use at(-1) for the last element.'],
    ['Arrays are ordered lists.', 'slice copies, splice mutates.']),

  t('Array Methods', 'Intermediate',
    'Array methods like map, filter, reduce, find, some, every and sort transform data in a declarative way.',
    ['map returns a new array of the same length, filter keeps matching items, reduce folds an array into a single value, and find returns the first match. They do not mutate the original array.',
     'sort mutates the array and sorts as strings by default, so always pass a comparator for numbers. toSorted() is the non-mutating alternative in modern runtimes.'],
    ['javascript', `arr.map(fn)      arr.filter(fn)
arr.reduce((acc, x) => acc, initial)
arr.find(fn)     arr.some(fn)   arr.every(fn)`],
    ['javascript', `const prices = [20, 5, 12];
console.log(prices.map(p => p * 2));
console.log(prices.filter(p => p > 10));
console.log(prices.reduce((sum, p) => sum + p, 0));
console.log([10, 9, 1].sort());
console.log([10, 9, 1].sort((a, b) => a - b));`],
    `[ 40, 10, 24 ]
[ 20, 12 ]
37
[ 1, 10, 9 ]
[ 1, 9, 10 ]`,
    ['Using sort without a comparator on numbers.', 'Forgetting the initial value in reduce.'],
    ['Chain methods for readable pipelines.', 'Do not use map when you only need side effects.'],
    ['map, filter and reduce return new values.', 'sort needs a comparator for numbers.']),

  t('Objects', 'Beginner',
    'Objects are collections of key-value pairs that model things with properties and methods.',
    ['Properties are accessed with dot or bracket notation. Shorthand syntax lets you write { name } instead of { name: name }, and computed keys use [expression].',
     'Object.keys, Object.values and Object.entries list contents, Object.assign and spread copy shallowly, and structuredClone makes a deep copy.'],
    ['javascript', `const obj = { key: "value", method() { return this.key; } };
obj.key;  obj["key"];`],
    ['javascript', `const name = "Asha";
const user = { name, age: 21, greet() { return "Hi " + this.name; } };
console.log(user.greet());
console.log(Object.keys(user));
console.log(Object.entries({ a: 1, b: 2 }));`],
    `Hi Asha
[ 'name', 'age', 'greet' ]
[ [ 'a', 1 ], [ 'b', 2 ] ]`,
    ['Assuming spread makes a deep copy.', 'Using an arrow function as a method that needs this.'],
    ['Use structuredClone for deep copies.', 'Use Object.hasOwn to check own properties.'],
    ['Objects map keys to values.', 'Copies made with spread are shallow.']),

  t('Destructuring', 'Intermediate',
    'Destructuring unpacks values from arrays or properties from objects into variables with a concise syntax.',
    ['Object destructuring matches by property name and supports renaming (name: alias), default values and nested patterns. Array destructuring matches by position.',
     'It is common in function parameters and React hooks, such as const [count, setCount] = useState(0).'],
    ['javascript', `const { a, b: renamed = 5 } = obj;
const [first, , third] = arr;`],
    ['javascript', `const user = { name: "Asha", address: { city: "Jaipur" } };
const { name, address: { city }, role = "student" } = user;
console.log(name, city, role);
const [x, y = 9] = [1];
console.log(x, y);`],
    `Asha Jaipur student
1 9`,
    ['Destructuring from null or undefined, which throws.', 'Over-nesting patterns until they are unreadable.'],
    ['Destructure function parameters for clarity.', 'Provide defaults to avoid undefined.'],
    ['Objects destructure by name, arrays by position.', 'Defaults apply only for undefined.']),

  t('Spread and Rest Operators', 'Intermediate',
    'The ... syntax spreads iterables into individual elements, or collects remaining items into an array or object (rest).',
    ['In calls and literals ... expands values: [...a, ...b] merges arrays and { ...obj, x: 1 } creates a shallow copy with an override. In parameters and destructuring ... gathers the remaining items.',
     'Spread is the foundation of immutable updates in React and Redux code.'],
    ['javascript', `const merged = [...a, ...b];
const copy = { ...obj, key: "new" };
function fn(first, ...rest) {}`],
    ['javascript', `const base = { theme: "light", size: 14 };
const next = { ...base, theme: "dark" };
console.log(next);
const [head, ...tail] = [1, 2, 3];
console.log(head, tail);
console.log(Math.max(...[4, 9, 2]));`],
    `{ theme: 'dark', size: 14 }
1 [ 2, 3 ]
9`,
    ['Assuming nested objects are copied by spread.', 'Spreading very large arrays into function calls.'],
    ['Place overrides after the spread.', 'Use rest to ignore known keys when forwarding props.'],
    ['Spread expands, rest collects.', 'Spread copies are shallow.']),

  t('Scope', 'Intermediate',
    'Scope determines where a variable can be accessed: global, function or block scope.',
    ['let and const are block-scoped (limited to the nearest braces), while var is function-scoped. Inner scopes can read variables from outer scopes through the scope chain.',
     'Accidentally creating globals is a common bug, and modules and strict mode help prevent it.'],
    ['javascript', `{ let a = 1; }       // a only exists in this block
function f() { var b = 2; } // b only exists in f`],
    ['javascript', `const outer = "global";
function show() {
  const inner = "local";
  if (true) { let blockOnly = "block"; var leaky = "function"; }
  console.log(outer, inner, leaky);
}
show();
console.log(typeof inner);`],
    `global local function
undefined`,
    ['Relying on var inside loops and blocks.', 'Shadowing variables unintentionally.'],
    ['Declare variables in the narrowest scope.', 'Use "use strict" or ES modules.'],
    ['let and const are block-scoped.', 'The scope chain looks outward for variables.']),

  t('Hoisting', 'Intermediate',
    'Hoisting is the behavior where declarations are processed before code runs, so some names are usable before their line.',
    ['Function declarations are fully hoisted and callable before definition. var declarations are hoisted and initialized as undefined, while let and const are hoisted but stay in the temporal dead zone until their declaration runs.',
     'Accessing a let or const variable too early throws a ReferenceError.'],
    ['javascript', `console.log(a); // undefined
var a = 1;
hello();        // works
function hello() {}`],
    ['javascript', `console.log(typeof early);
var early = 5;
console.log(hoisted());
function hoisted() { return "I was hoisted"; }
try { console.log(late); } catch (e) { console.log(e.name); }
let late = 1;`],
    `undefined
I was hoisted
ReferenceError`,
    ['Calling function expressions before they are assigned.', 'Assuming let and const are not hoisted at all.'],
    ['Declare variables at the top of their scope.', 'Prefer const/let to avoid hoisting surprises.'],
    ['Declarations are processed first.', 'Temporal dead zone protects let and const.']),

  t('Closures', 'Intermediate',
    'A closure is a function that remembers the variables of the scope where it was created, even after that scope has finished.',
    ['Each call of an outer function creates a fresh scope, and any inner function keeps a live reference to it. Closures enable private state, factories, memoization and callbacks.',
     'Because closures keep variables alive, long-lived closures that capture large objects can cause memory leaks.'],
    ['javascript', `function outer() {
  let count = 0;
  return function inner() { return ++count; };
}`],
    ['javascript', `function makeCounter() {
  let count = 0;
  return () => ++count;
}
const a = makeCounter();
const b = makeCounter();
console.log(a(), a(), a());
console.log(b());`],
    `1 2 3
1`,
    ['Creating closures in loops with var, so all share one variable.', 'Capturing large objects in long-lived callbacks.'],
    ['Use closures for encapsulation.', 'Clean up listeners and timers that hold references.'],
    ['Inner functions remember their outer variables.', 'Each call creates an independent closure.']),

  t('Callbacks', 'Intermediate',
    'A callback is a function passed to another function to be executed later, either synchronously or after an asynchronous operation.',
    ['Callbacks power events, timers and array methods. In Node.js the convention is error-first callbacks: callback(err, result).',
     'Deeply nested callbacks create callback hell, which Promises and async/await were designed to flatten.'],
    ['javascript', `function doWork(callback) {
  callback(result);
}
setTimeout(callback, 1000);`],
    ['javascript', `function fetchUser(id, done) {
  setTimeout(() => done(null, { id, name: "Asha" }), 10);
}
fetchUser(1, (err, user) => {
  if (err) return console.log("error");
  console.log("Got", user.name);
});
console.log("Waiting...");`],
    `Waiting...
Got Asha`,
    ['Not handling the error argument.', 'Calling the callback more than once.'],
    ['Keep callbacks shallow and name them.', 'Prefer Promises for async flows.'],
    ['Callbacks are functions passed as arguments.', 'Async callbacks run after the current code finishes.']),

  t('Higher Order Functions', 'Intermediate',
    'A higher-order function takes functions as arguments, returns a function, or both.',
    ['map, filter and reduce are the best-known examples. Function factories, decorators and middleware all use the same idea.',
     'Higher-order functions enable composition: building complex behavior by combining small pure functions.'],
    ['javascript', `const hof = (fn) => (x) => fn(x) * 2;
const compose = (f, g) => (x) => f(g(x));`],
    ['javascript', `const multiplyBy = (n) => (x) => x * n;
const double = multiplyBy(2);
const addOne = (x) => x + 1;
const compose = (f, g) => (x) => f(g(x));
console.log(double(5));
console.log(compose(double, addOne)(4));`],
    `10
10`,
    ['Putting side effects inside functions passed to map.', 'Over-abstracting simple code.'],
    ['Write small pure functions.', 'Name returned functions for easier debugging.'],
    ['Functions can accept and return functions.', 'Composition builds behavior from small parts.']),

  t('Promises', 'Intermediate',
    'A Promise represents the eventual result of an asynchronous operation and is in one of three states: pending, fulfilled or rejected.',
    ['Use .then for success, .catch for errors and .finally for cleanup; each returns a new promise so they chain. Promise.all waits for all promises, Promise.allSettled never rejects and Promise.race resolves with the first result.',
     'Rejections that are not handled trigger unhandledrejection warnings, so always end chains with a catch.'],
    ['javascript', `new Promise((resolve, reject) => { });
promise.then(onSuccess).catch(onError).finally(cleanup);`],
    ['javascript', `const wait = (ms, value) => new Promise(res => setTimeout(() => res(value), ms));
Promise.all([wait(10, "A"), wait(5, "B")])
  .then(values => console.log(values))
  .catch(err => console.log("failed", err))
  .finally(() => console.log("done"));`],
    `[ 'A', 'B' ]
done`,
    ['Forgetting to return inside .then, which breaks the chain.', 'No catch handler at the end.'],
    ['Always handle rejections.', 'Use Promise.all for independent tasks to run in parallel.'],
    ['Promises model future values.', 'Chains need a final catch.']),

  t('Async/Await', 'Intermediate',
    'async and await let you write promise-based code that reads like synchronous code.',
    ['An async function always returns a promise. await pauses the function until the promise settles, without blocking the thread, and throws if the promise rejects, so use try/catch.',
     'Awaiting tasks one after another is slow if they are independent. Start them together and await Promise.all instead.'],
    ['javascript', `async function run() {
  try { const data = await fetchSomething(); }
  catch (error) { /* handle */ }
}`],
    ['javascript', `const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));
async function main() {
  try {
    const [a, b] = await Promise.all([wait(10, "one"), wait(10, "two")]);
    console.log(a, b);
    throw new Error("Boom");
  } catch (e) {
    console.log("Caught:", e.message);
  }
}
main();`],
    `one two
Caught: Boom`,
    ['Using await in a loop for independent requests.', 'Forgetting that async functions return promises.'],
    ['Use try/catch around await.', 'Use Promise.all for parallel work.'],
    ['await unwraps a promise value.', 'Parallelize independent operations.']),

  t('DOM Manipulation', 'Intermediate',
    'The DOM is the browser object tree of a page, and JavaScript can select, create, modify and remove nodes.',
    ['querySelector and querySelectorAll select elements with CSS selectors. You can change textContent, classList, attributes and style, and create nodes with createElement and append them.',
     'Use textContent instead of innerHTML for user data to avoid XSS, and batch DOM changes to avoid repeated layout work.'],
    ['javascript', `const el = document.querySelector(".card");
el.textContent = "Hello";
el.classList.toggle("active");
document.body.append(newNode);`],
    ['javascript', `const list = document.createElement("ul");
["HTML", "CSS", "JS"].forEach(name => {
  const li = document.createElement("li");
  li.textContent = name;
  list.append(li);
});
document.body.append(list);
console.log(list.children.length, list.firstChild.textContent);`],
    '3 HTML',
    ['Using innerHTML with untrusted input.', 'Selecting elements before the DOM is loaded.'],
    ['Use textContent for text.', 'Cache element references you reuse.'],
    ['The DOM is a tree of nodes.', 'textContent is safer than innerHTML.']),

  t('Events', 'Intermediate',
    'Events are signals such as clicks, key presses and form submissions that your code can listen to with addEventListener.',
    ['A listener receives an event object with details like target and key. preventDefault stops the default browser action, and stopPropagation stops bubbling to parent elements.',
     'Events travel through capture, target and bubble phases. Remove listeners you no longer need, or use the once and signal options.'],
    ['javascript', `element.addEventListener("click", (event) => {
  event.preventDefault();
});`],
    ['javascript', `const btn = document.createElement("button");
let clicks = 0;
btn.addEventListener("click", () => { clicks++; });
btn.click(); btn.click();
console.log("clicks:", clicks);`],
    'clicks: 2',
    ['Adding anonymous listeners that can never be removed.', 'Using inline onclick attributes everywhere.'],
    ['Use addEventListener.', 'Clean up listeners for removed elements.'],
    ['Events bubble up the DOM.', 'preventDefault cancels default behavior.']),

  t('Event Delegation', 'Advanced',
    'Event delegation attaches one listener to a parent and handles events from its children using event bubbling.',
    ['Instead of attaching a listener to every list item, listen on the list and check event.target (or closest()). It works for items added later and uses less memory.',
     'Use element.closest(selector) to find the matching ancestor, because the target may be a nested child such as an icon.'],
    ['javascript', `list.addEventListener("click", (e) => {
  const item = e.target.closest("li");
  if (!item || !list.contains(item)) return;
});`],
    ['javascript', `const ul = document.createElement("ul");
ul.innerHTML = "<li data-id='1'>One</li><li data-id='2'>Two</li>";
ul.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li) console.log("clicked", li.dataset.id);
});
ul.children[1].click();`],
    'clicked 2',
    ['Checking only event.target, which may be a child element.', 'Delegating events that do not bubble (such as focus).'],
    ['Use closest() for robust matching.', 'Delegate on the nearest stable parent.'],
    ['One parent listener handles many children.', 'closest() handles nested targets.']),

  t('Error Handling', 'Intermediate',
    'Errors are handled with try, catch and finally, and you can raise your own with throw and Error objects.',
    ['Throw Error objects (not strings) so you get a message and a stack trace. Create custom error classes by extending Error to distinguish error types.',
     'try/catch handles synchronous errors and awaited promises. Unhandled errors can be tracked with window error events.'],
    ['javascript', `try { riskyCode(); }
catch (err) { console.error(err.message); }
finally { cleanup(); }`],
    ['javascript', `class ValidationError extends Error {
  constructor(message) { super(message); this.name = "ValidationError"; }
}
function parseAge(value) {
  if (Number.isNaN(Number(value))) throw new ValidationError("Age must be a number");
  return Number(value);
}
try { parseAge("abc"); }
catch (e) { console.log(e.name + ": " + e.message); }
finally { console.log("finished"); }`],
    `ValidationError: Age must be a number
finished`,
    ['Swallowing errors with an empty catch block.', 'Throwing plain strings.'],
    ['Handle errors where you can recover.', 'Log with context but never expose secrets.'],
    ['Throw Error objects.', 'finally always runs.']),

  t('ES6+ Features', 'Intermediate',
    'ES6 (ES2015) and later editions added let/const, arrow functions, classes, modules, template literals, destructuring, optional chaining and more.',
    ['Template literals use backticks and allow interpolation with a dollar sign and braces. Classes are syntactic sugar over prototypes, and Map and Set provide better collections than plain objects and arrays in some cases.',
     'Newer additions include optional chaining (?.), nullish coalescing (??), Array.at, Object.hasOwn, structuredClone and top-level await in modules.'],
    ['javascript', `const msg = \`Hello \${name}\`;
class Dog { constructor(n) { this.name = n; } }
const set = new Set([1, 1, 2]);`],
    ['javascript', `const name = "Asha";
console.log(\`Hello \${name}, 2 + 3 = \${2 + 3}\`);
class Animal {
  constructor(name) { this.name = name; }
  speak() { return this.name + " makes a sound"; }
}
class Dog extends Animal { speak() { return this.name + " barks"; } }
console.log(new Dog("Rex").speak());
console.log([...new Set([1, 1, 2, 3, 3])]);`],
    `Hello Asha, 2 + 3 = 5
Rex barks
[ 1, 2, 3 ]`,
    ['Using features without checking target browser support.', 'Mixing var and let in the same codebase.'],
    ['Use a transpiler such as Vite or Babel when targeting old browsers.', 'Prefer modern syntax for readability.'],
    ['Modern JavaScript is more expressive.', 'Template literals and classes are everyday tools.']),

  t('Local Storage', 'Beginner',
    'localStorage stores key-value string pairs in the browser with no expiry, per origin.',
    ['Data persists after closing the browser and is shared across tabs of the same origin. Values are strings, so serialize objects with JSON.stringify and parse with JSON.parse.',
     'Storage is synchronous, limited to about 5 MB and readable by any script on the page, so never store tokens or sensitive data in it.'],
    ['javascript', `localStorage.setItem("key", "value");
localStorage.getItem("key");
localStorage.removeItem("key");`],
    ['javascript', `const settings = { theme: "dark", fontSize: 16 };
try {
  localStorage.setItem("settings", JSON.stringify(settings));
  const saved = JSON.parse(localStorage.getItem("settings"));
  console.log(saved.theme, saved.fontSize);
} catch (e) {
  console.log("Storage unavailable");
}`],
    'dark 16 (the in-page Run sandbox blocks storage and prints "Storage unavailable"; in a normal page you get the line shown)',
    ['Storing objects without JSON.stringify ("[object Object]").', 'Storing authentication tokens or personal data.'],
    ['Wrap access in try/catch.', 'Version your stored data shape.'],
    ['localStorage persists strings per origin.', 'Do not store secrets there.']),

  t('Session Storage', 'Beginner',
    'sessionStorage has the same API as localStorage but its data is cleared when the tab or window is closed.',
    ['Each tab gets its own separate sessionStorage, even for the same origin. It is useful for temporary UI state, multi-step form drafts or one-time messages.',
     'It shares the same limitations: strings only, synchronous and accessible to scripts on the page.'],
    ['javascript', `sessionStorage.setItem("draft", "text");
sessionStorage.getItem("draft");
sessionStorage.clear();`],
    ['javascript', `try {
  sessionStorage.setItem("step", "2");
  console.log("Current step:", sessionStorage.getItem("step"));
  sessionStorage.removeItem("step");
  console.log(sessionStorage.getItem("step"));
} catch (e) {
  console.log("Storage unavailable");
}`],
    `Current step: 2
null  (in the Run sandbox storage is blocked, so it prints "Storage unavailable"; in a normal page you get the lines shown)`,
    ['Expecting data to be shared between tabs.', 'Assuming data survives a browser restart.'],
    ['Use it for short-lived state.', 'Use try/catch for restricted environments.'],
    ['Tab-scoped and cleared on close.', 'Same API as localStorage.']),

  t('Fetch API', 'Intermediate',
    'The Fetch API makes HTTP requests from JavaScript and returns promises that resolve to Response objects.',
    ['fetch only rejects on network failure; HTTP errors such as 404 or 500 still resolve, so check response.ok. Parse the body with response.json() or response.text().',
     'Pass an options object for method, headers and body. Use AbortController to cancel requests and always handle errors.'],
    ['javascript', `const res = await fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});
if (!res.ok) throw new Error(res.status);`],
    ['javascript', `async function getTodo(id) {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos/" + id);
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}
getTodo(1)
  .then(todo => console.log(todo.id, typeof todo.title))
  .catch(err => console.log("Request failed:", err.message));`],
    '1 string (requires an internet connection; otherwise "Request failed")',
    ['Assuming fetch rejects on 404 or 500.', 'Forgetting Content-Type when sending JSON.'],
    ['Check response.ok.', 'Use AbortController for cancellation and timeouts.'],
    ['fetch returns a promise of a Response.', 'HTTP errors do not reject automatically.']),

  t('JSON', 'Beginner',
    'JSON (JavaScript Object Notation) is a lightweight text format for exchanging data, using objects, arrays, strings, numbers, booleans and null.',
    ['JSON.stringify converts a value to a JSON string and JSON.parse converts a string back. Keys must be double-quoted strings, and functions, undefined and symbols are dropped by stringify.',
     'JSON.parse throws on invalid input, so wrap it in try/catch when handling external data. Dates become strings and must be revived manually.'],
    ['javascript', `JSON.stringify(value, null, 2);
JSON.parse(text);`],
    ['javascript', `const data = { name: "Asha", skills: ["HTML", "CSS"], active: true, note: undefined };
const text = JSON.stringify(data);
console.log(text);
console.log(JSON.parse(text).skills[1]);
try { JSON.parse("{bad json}"); } catch (e) { console.log(e.name); }`],
    `{"name":"Asha","skills":["HTML","CSS"],"active":true}
CSS
SyntaxError`,
    ['Using single quotes in JSON strings.', 'Expecting Dates and functions to survive a round trip.'],
    ['Validate parsed external data.', 'Use the third argument of stringify to pretty print.'],
    ['JSON is text; stringify and parse convert.', 'It supports a limited set of types.']),

  t('Modules', 'Intermediate',
    'ES modules let you split code into files using export and import, with their own scope and static analysis.',
    ['Named exports can be imported by name, while a default export can be imported with any name. Modules run in strict mode, have their own scope and are executed once.',
     'Use type="module" in the browser or a bundler like Vite. Dynamic import() loads modules lazily and returns a promise.'],
    ['javascript', `// math.js
export const add = (a, b) => a + b;
export default function multiply(a, b) { return a * b; }
// main.js
import multiply, { add } from "./math.js";`],
    ['node', `// utils/format.js
export function money(value) { return "$" + value.toFixed(2); }

// app.js
import { money } from "./utils/format.js";
console.log(money(5));

// lazy loading
const mod = await import("./heavy.js");`],
    'Output of money(5): $5.00',
    ['Mixing CommonJS require with ES import without configuration.', 'Circular imports between modules.'],
    ['Prefer named exports for consistency.', 'Lazy load rarely used code with import().'],
    ['export and import split code into files.', 'Modules have their own scope.'],
    { }),

  t('Execution Context', 'Advanced',
    'An execution context is the environment in which JavaScript code is evaluated, holding variables, scope chain and the value of this.',
    ['There is a global context and a new function context for every call. Each context has a creation phase (hoisting, setting up scope and this) and an execution phase.',
     'The call stack tracks active contexts in last-in-first-out order. Too deep recursion causes a stack overflow (RangeError).'],
    ['javascript', `function a() { b(); }
function b() { c(); }
a(); // stack: global -> a -> b -> c`],
    ['javascript', `function third() { console.log("third"); }
function second() { third(); console.log("second"); }
function first() { second(); console.log("first"); }
first();
function recurse() { return recurse(); }
try { recurse(); } catch (e) { console.log(e.name); }`],
    `third
second
first
RangeError`,
    ['Writing recursion without a base case.', 'Misunderstanding what this refers to in different contexts.'],
    ['Use iteration or tail-aware patterns for deep recursion.', 'Use the debugger call stack panel.'],
    ['Each call creates an execution context.', 'The call stack is LIFO.']),

  t('Event Loop', 'Advanced',
    'The event loop lets single-threaded JavaScript handle asynchronous work by moving finished tasks from queues to the call stack.',
    ['Synchronous code runs first. Then the microtask queue (promises, queueMicrotask) is drained completely, and only afterwards the next macrotask (setTimeout, events, I/O) runs.',
     'Long synchronous tasks block rendering and input, so break up heavy work or move it to Web Workers.'],
    ['javascript', `console.log("sync");
setTimeout(() => console.log("macrotask"), 0);
Promise.resolve().then(() => console.log("microtask"));`],
    ['javascript', `console.log("1: start");
setTimeout(() => console.log("4: timeout"), 0);
Promise.resolve().then(() => console.log("3: promise"));
console.log("2: end");`],
    `1: start
2: end
3: promise
4: timeout`,
    ['Assuming setTimeout 0 runs immediately.', 'Blocking the main thread with heavy loops.'],
    ['Offload CPU-heavy work to workers.', 'Remember microtasks run before timers.'],
    ['Order: sync, microtasks, macrotasks.', 'Never block the main thread.']),

  t('Memory Management', 'Advanced',
    'JavaScript manages memory automatically with garbage collection, which frees objects that are no longer reachable.',
    ['Memory is allocated when values are created and freed when no references remain (mark-and-sweep). Reachability from roots such as globals and the call stack decides what stays.',
     'Leaks happen when references linger: forgotten timers, detached DOM nodes held in variables, growing caches and unremoved event listeners. WeakMap and WeakSet hold keys weakly.'],
    ['javascript', `const cache = new WeakMap();
cache.set(obj, "metadata"); // freed when obj is unreachable`],
    ['javascript', `let user = { name: "Asha" };
const registry = new WeakMap();
registry.set(user, "session-1");
console.log(registry.has(user));
user = null; // object becomes eligible for garbage collection
const timer = setInterval(() => {}, 1000);
clearInterval(timer);
console.log("cleaned up");`],
    `true
cleaned up`,
    ['Leaving intervals and listeners running.', 'Unbounded global caches.'],
    ['Clean up in effect cleanup or disconnect callbacks.', 'Use browser memory profiling tools.'],
    ['Unreachable objects are garbage collected.', 'Leaks come from lingering references.']),
];
