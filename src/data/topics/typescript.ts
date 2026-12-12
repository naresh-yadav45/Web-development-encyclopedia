import { t } from './helper';
import type { RawTopic } from '../../types';

export const typescript: RawTopic[] = [
  t('Introduction to TypeScript', 'Beginner',
    'TypeScript is a typed superset of JavaScript that compiles to plain JavaScript and catches many bugs before code runs.',
    ['TypeScript adds a static type system on top of JavaScript. The compiler checks types, then removes them, so the output is ordinary JavaScript that runs anywhere.',
     'Types act as living documentation and power editor features like autocomplete and safe refactoring. Tools such as Vite compile TypeScript automatically.'],
    ['typescript', `let value: string = "text";
function double(n: number): number { return n * 2; }`],
    ['typescript', `function greet(name: string): string {
  return "Hello, " + name;
}
greet("Asha");
// greet(42);  // Error: Argument of type 'number' is not assignable to 'string'`],
    'Returns "Hello, Asha"; calling greet(42) is a compile-time error.',
    ['Treating TypeScript as a runtime validator (types are erased).', 'Using any everywhere to silence errors.'],
    ['Enable strict mode in tsconfig.', 'Let inference do the work where types are obvious.'],
    ['TypeScript is JavaScript plus compile-time types.', 'Types are erased at runtime.']),

  t('Type Annotations', 'Beginner',
    'Type annotations explicitly declare the type of variables, parameters and return values with a colon.',
    ['TypeScript infers types from initial values, so annotate when inference is not enough: function parameters, public API return types and variables declared without a value.',
     'Prefer unknown over any when the type is not known yet; unknown forces you to check before using the value.'],
    ['typescript', `let age: number = 25;
const names: string[] = ["a", "b"];
function add(a: number, b: number): number { return a + b; }`],
    ['typescript', `let city = "Jaipur";        // inferred as string
let count: number;            // annotation needed
count = 5;
function parse(input: unknown): number {
  if (typeof input === "string") return Number(input);
  return 0;
}`],
    'city is string, count is number, and parse safely narrows an unknown input.',
    ['Annotating everything, adding noise.', 'Using any instead of unknown.'],
    ['Annotate function boundaries.', 'Use unknown and narrow it.'],
    ['Annotations use name: Type.', 'Inference reduces boilerplate.']),

  t('Primitive Types', 'Beginner',
    'TypeScript primitive types are string, number, boolean, bigint, symbol, null and undefined, plus special types any, unknown, never and void.',
    ['void marks functions that return nothing, never marks values that cannot occur (functions that throw or exhaustive checks), and unknown is the type-safe counterpart of any.',
     'With strictNullChecks enabled, null and undefined are not assignable to other types unless you include them in a union.'],
    ['typescript', `let s: string; let n: number; let b: boolean;
let u: undefined; let nul: null;
function log(): void {}
function fail(): never { throw new Error("x"); }`],
    ['typescript', `let username: string | null = null;
username = "asha";
function print(msg: string): void { console.log(msg); }
function assertNever(x: never): never { throw new Error("Unexpected: " + x); }`],
    'username can hold a string or null; assertNever fails to compile when a union case is missed.',
    ['Disabling strictNullChecks.', 'Using Number, String (wrapper objects) instead of number, string.'],
    ['Use lowercase primitive types.', 'Use never for exhaustiveness checks.'],
    ['unknown is safer than any.', 'void means no useful return value.']),

  t('Arrays and Tuples', 'Beginner',
    'Arrays hold many values of one type, while tuples are fixed-length arrays whose positions have specific types.',
    ['Write arrays as string[] or Array<string>. Tuples such as [string, number] enforce both length and order, which is useful for return values like React hooks.',
     'readonly arrays and tuples prevent mutation, and labeled tuple elements document their meaning.'],
    ['typescript', `const ids: number[] = [1, 2, 3];
const pair: [string, number] = ["age", 30];
const frozen: readonly string[] = ["a", "b"];`],
    ['typescript', `function useRange(): [number, (n: number) => void] {
  let value = 0;
  return [value, (n) => { value = n; }];
}
const [current, setCurrent] = useRange();
type Point = [x: number, y: number];
const p: Point = [10, 20];`],
    'Destructuring a tuple gives each element its own type; assigning [10] to Point is an error.',
    ['Using a tuple where an object with named fields is clearer.', 'Mutating arrays that should be readonly.'],
    ['Use readonly for inputs you do not modify.', 'Use objects for more than three fields.'],
    ['Tuples fix length and order.', 'readonly protects data from mutation.']),

  t('Interfaces', 'Beginner',
    'An interface describes the shape of an object: its property names, types and methods.',
    ['Interfaces support optional properties (?), readonly properties, method signatures and extension with extends. Objects only need to have at least the required members to satisfy an interface (structural typing).',
     'Declaration merging lets multiple interfaces with the same name combine, which is how libraries are augmented.'],
    ['typescript', `interface User {
  readonly id: number;
  name: string;
  email?: string;
}
interface Admin extends User { role: "admin"; }`],
    ['typescript', `interface User { id: number; name: string; email?: string }
interface Admin extends User { permissions: string[] }
const admin: Admin = { id: 1, name: "Asha", permissions: ["all"] };
function label(u: User) { return u.name + (u.email ?? ""); }
label(admin);`],
    'admin satisfies both Admin and User, so it can be passed to label().',
    ['Making every property optional to avoid errors.', 'Declaring huge interfaces with unrelated fields.'],
    ['Model your API data with interfaces.', 'Extend instead of duplicating.'],
    ['Interfaces describe object shapes.', 'TypeScript typing is structural.']),

  t('Type Aliases', 'Beginner',
    'A type alias gives a name to any type, including unions, tuples, functions and object shapes.',
    ['Unlike interfaces, type aliases can name unions, primitives and mapped types. Both can describe objects; interfaces are better for extendable object contracts, while type is more flexible.',
     'Literal types such as "light" | "dark" create precise, self-documenting types.'],
    ['typescript', `type ID = string | number;
type Theme = "light" | "dark";
type Handler = (event: Event) => void;`],
    ['typescript', `type Status = "idle" | "loading" | "error";
type ApiResponse<T> = { data: T; status: Status };
const res: ApiResponse<string[]> = { data: ["a"], status: "idle" };`],
    'status only accepts "idle", "loading" or "error"; any other string is a compile error.',
    ['Using string where a union of literals is more accurate.', 'Duplicating the same inline object type in many places.'],
    ['Name complex types.', 'Use literal unions instead of loose strings.'],
    ['type can alias any type.', 'Literal unions model fixed choices.']),

  t('Union and Intersection Types', 'Intermediate',
    'A union type (A | B) can be one of several types, while an intersection (A & B) combines several types into one.',
    ['With unions you can only use members common to all types until you narrow the value. Discriminated unions use a shared literal property such as kind to make narrowing exact.',
     'Intersections merge object types, which is useful for composing props or mixins.'],
    ['typescript', `type Result = string | number;
type Employee = Person & { company: string };`],
    ['typescript', `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number };
function area(s: Shape): number {
  switch (s.kind) {
    case "circle": return Math.PI * s.radius ** 2;
    case "square": return s.size ** 2;
  }
}`],
    'area() narrows by kind, so each branch can safely access its own properties.',
    ['Accessing a property that exists on only one union member.', 'Intersecting conflicting types, producing never.'],
    ['Use discriminated unions for state modeling.', 'Add an exhaustive default with never.'],
    ['Union means one of; intersection means all of.', 'A discriminant property enables safe narrowing.']),

  t('Enums', 'Intermediate',
    'Enums define a set of named constants, available as numeric enums, string enums or const enums.',
    ['Numeric enums auto-increment and create a reverse mapping, while string enums are explicit and easier to debug. Enums exist at runtime and generate JavaScript code.',
     'Many teams prefer a union of string literals or an as const object because it adds no runtime code and works better with erasable syntax.'],
    ['typescript', `enum Direction { Up = "UP", Down = "DOWN" }
const Roles = { Admin: "admin", User: "user" } as const;
type Role = typeof Roles[keyof typeof Roles];`],
    ['typescript', `enum Status { Active = "ACTIVE", Inactive = "INACTIVE" }
function describe(s: Status) { return s === Status.Active ? "On" : "Off"; }
const Roles = { Admin: "admin", User: "user" } as const;
type Role = typeof Roles[keyof typeof Roles]; // "admin" | "user"`],
    'describe(Status.Active) returns "On"; Role is the union "admin" | "user".',
    ['Using numeric enums where values leak into APIs.', 'Using const enums with isolated modules incorrectly.'],
    ['Prefer string enums or as const objects.', 'Keep enum members meaningful.'],
    ['Enums create named constants.', 'Literal unions are a lightweight alternative.']),

  t('Functions in TypeScript', 'Intermediate',
    'TypeScript types function parameters and return values, and supports optional parameters, defaults, rest parameters and overloads.',
    ['Optional parameters use ? and must come after required ones. Function types are written as (a: number) => string and callbacks should be typed the same way.',
     'Overloads let a function accept different argument shapes with a precise return type for each. Generic functions preserve relationships between input and output types.'],
    ['typescript', `function greet(name: string, greeting = "Hello", punctuation?: string): string { return greeting + " " + name; }
type Callback = (error: Error | null, data?: string) => void;`],
    ['typescript', `function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {
  return typeof value === "number" ? value.toFixed(2) : value.trim();
}
format(3.14159);   // "3.14"
format("  hi ");   // "hi"`],
    'format(3.14159) returns "3.14" and format("  hi ") returns "hi".',
    ['Forgetting return types on exported functions.', 'Overloads that are not compatible with the implementation.'],
    ['Type public function signatures explicitly.', 'Prefer union parameters over many overloads when simple.'],
    ['Type parameters and return values.', 'Overloads describe multiple call signatures.']),

  t('Generics', 'Advanced',
    'Generics let you write reusable code that works with many types while preserving type information, using type parameters like <T>.',
    ['A generic function infers T from its arguments, so first<T>(arr: T[]): T returns the exact element type. Constraints with extends restrict T to types with certain properties.',
     'Generic interfaces and classes model containers like Promise<T> and Array<T>, and default type parameters reduce verbosity.'],
    ['typescript', `function identity<T>(value: T): T { return value; }
function longest<T extends { length: number }>(a: T, b: T): T { return a.length >= b.length ? a : b; }`],
    ['typescript', `interface ApiResult<T> { data: T; error?: string }
async function fetchJson<T>(url: string): Promise<ApiResult<T>> {
  const res = await fetch(url);
  return { data: (await res.json()) as T };
}
type User = { id: number; name: string };
const result = await fetchJson<User[]>("/api/users");`],
    'result.data is typed as User[], so result.data[0].name is checked by the compiler.',
    ['Using any instead of a generic.', 'Casting with as T without validating runtime data.'],
    ['Constrain generics with extends.', 'Validate untrusted JSON at runtime.'],
    ['Generics keep types flexible and precise.', 'Constraints limit what T can be.']),

  t('Classes', 'Intermediate',
    'TypeScript classes add typed properties, access modifiers, abstract classes and interface implementation on top of JavaScript classes.',
    ['Parameter properties let you declare and assign fields in the constructor signature. Classes can implement interfaces to guarantee a contract, and abstract classes provide partially implemented base types.',
     'Use readonly for immutable fields and getters and setters for computed access.'],
    ['typescript', `class Person {
  constructor(public name: string, private age: number) {}
  greet(): string { return "Hi " + this.name; }
}`],
    ['typescript', `interface Logger { log(message: string): void }
class ConsoleLogger implements Logger {
  log(message: string) { console.log("[log]", message); }
}
abstract class Shape { abstract area(): number; describe() { return "Area: " + this.area(); } }
class Square extends Shape { constructor(private side: number) { super(); } area() { return this.side ** 2; } }
new Square(3).describe();`],
    'new Square(3).describe() returns "Area: 9".',
    ['Overusing inheritance instead of composition.', 'Assuming private fields are hidden at runtime (TS private is compile-time only).'],
    ['Prefer composition.', 'Use #private fields for runtime privacy.'],
    ['Classes combine data and behavior with types.', 'Interfaces define contracts for classes.']),

  t('Access Modifiers', 'Intermediate',
    'public, private, protected and readonly control which code can access or change class members.',
    ['public (default) is accessible everywhere, protected is accessible in the class and subclasses, and private only inside the class. They are checked by the compiler only.',
     'JavaScript #private fields are enforced at runtime, so use them when real encapsulation matters.'],
    ['typescript', `class Account {
  public owner: string;
  private balance = 0;
  protected id = 1;
  readonly createdAt = new Date();
  #pin = 1234;
}`],
    ['typescript', `class BankAccount {
  private balance = 0;
  deposit(amount: number) { if (amount > 0) this.balance += amount; }
  getBalance() { return this.balance; }
}
const acct = new BankAccount();
acct.deposit(50);
// acct.balance = 1000;  // Error: 'balance' is private
console.log(acct.getBalance());`],
    '50',
    ['Relying on private for security.', 'Exposing mutable state publicly.'],
    ['Expose methods, hide fields.', 'Use readonly for values set once.'],
    ['Modifiers restrict member access at compile time.', '#private is enforced at runtime.']),

  t('Type Narrowing', 'Intermediate',
    'Narrowing is how TypeScript refines a broad type to a more specific one inside a branch of code.',
    ['typeof, instanceof, the in operator, equality checks, truthiness and discriminant properties all narrow types. After a check, TypeScript knows more in that scope.',
     'Assertion functions and the satisfies operator help express intent. Avoid the as keyword when narrowing can do the job.'],
    ['typescript', `function f(x: string | number) {
  if (typeof x === "string") { x.toUpperCase(); }
  else { x.toFixed(2); }
}`],
    ['typescript', `type Cat = { meow(): void };
type Dog = { bark(): void };
function speak(pet: Cat | Dog) {
  if ("meow" in pet) pet.meow();
  else pet.bark();
}
function len(x?: string) { return x ? x.length : 0; }`],
    'Inside each branch TypeScript knows whether pet is Cat or Dog.',
    ['Using as to override the compiler when a check would do.', 'Forgetting that 0 and "" are falsy in truthiness narrowing.'],
    ['Narrow with checks, not assertions.', 'Keep unions small.'],
    ['Checks refine types inside blocks.', 'Prefer narrowing to type assertions.']),

  t('Utility Types', 'Advanced',
    'Utility types are built-in generic helpers such as Partial, Required, Pick, Omit, Record, Readonly and ReturnType.',
    ['Partial<T> makes all fields optional (useful for update payloads), Pick and Omit select or remove fields, Record<K, V> builds an object type from keys and values, and ReturnType extracts a function return type.',
     'They reduce duplication: derive new types from a single source of truth.'],
    ['typescript', `Partial<User>   Required<User>   Readonly<User>
Pick<User, "id">   Omit<User, "email">
Record<string, number>   ReturnType<typeof fn>`],
    ['typescript', `interface User { id: number; name: string; email: string }
type UserPreview = Pick<User, "id" | "name">;
type UserUpdate = Partial<Omit<User, "id">>;
type Scores = Record<string, number>;
const update: UserUpdate = { name: "New name" };
const scores: Scores = { math: 90 };`],
    'UserUpdate allows any subset of name and email but never id.',
    ['Rewriting nearly identical interfaces by hand.', 'Overusing deeply nested utility types that nobody can read.'],
    ['Derive types from one base type.', 'Name composed types.'],
    ['Utility types transform existing types.', 'They keep types DRY.']),

  t('Type Guards', 'Advanced',
    'A type guard is a runtime check that tells TypeScript a value has a more specific type, often written as a function returning value is Type.',
    ['User-defined guards use a type predicate (x is User). Built-in guards include typeof, instanceof and in. Guards are essential for validating external data such as API responses.',
     'Assertion functions (asserts x is T) throw on failure and narrow afterwards. Libraries like Zod generate guards from schemas.'],
    ['typescript', `function isString(x: unknown): x is string {
  return typeof x === "string";
}`],
    ['typescript', `interface User { id: number; name: string }
function isUser(value: unknown): value is User {
  return typeof value === "object" && value !== null &&
    typeof (value as User).id === "number" &&
    typeof (value as User).name === "string";
}
const data: unknown = JSON.parse('{"id":1,"name":"Asha"}');
if (isUser(data)) console.log(data.name);`],
    'Asha',
    ['Writing guards that return true without actually checking.', 'Trusting API data with as.'],
    ['Validate boundaries (network, storage).', 'Consider a schema validation library.'],
    ['Type predicates connect runtime checks and types.', 'Validate untrusted data.']),

  t('TypeScript with React', 'Intermediate',
    'TypeScript types React props, state, events, refs and hooks so components are safe to use and refactor.',
    ['Define props with an interface or type and annotate the component parameter. Hooks infer most types, but useState needs a generic when the initial value is null or an empty array.',
     'Use React.ChangeEvent, React.MouseEvent and ReactNode for events and children. Prefer union literal props over loose strings.'],
    ['tsx', `interface ButtonProps { label: string; onClick: () => void; variant?: "primary" | "ghost" }
function Button({ label, onClick, variant = "primary" }: ButtonProps) { }`],
    ['tsx', `import { useState, type ChangeEvent, type ReactNode } from "react";

interface User { id: number; name: string }

function Search({ children }: { children?: ReactNode }) {
  const [query, setQuery] = useState<string>("");
  const [user, setUser] = useState<User | null>(null);
  const onChange = (e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value);
  return <input value={query} onChange={onChange} />;
}`],
    'The input value and change handler are fully typed; passing a wrong prop type is a compile error.',
    ['Using React.FC with implicit children assumptions.', 'Typing events as any.'],
    ['Type props at the component boundary.', 'Use generics with useState for nullable state.'],
    ['TypeScript makes component APIs explicit.', 'Event and ref types come from React.']),
];
