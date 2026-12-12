import { t } from './helper';
import type { RawTopic } from '../../types';

export const react: RawTopic[] = [
  t('Introduction to React', 'Beginner',
    'React is a JavaScript library for building user interfaces from reusable components that describe what the UI should look like for a given state.',
    ['React is declarative: you describe the UI for the current state and React updates the DOM efficiently by comparing the new output with the previous one (reconciliation). The view is a function of state.',
     'React is usually started with a tool such as Vite or a framework such as Next.js. The library handles rendering, while routing and data fetching are chosen separately.'],
    ['bash', `npm create vite@latest my-app -- --template react-ts
cd my-app && npm install && npm run dev`],
    ['tsx', `import { createRoot } from "react-dom/client";

function App() {
  return <h1>Hello, React!</h1>;
}

createRoot(document.getElementById("root")!).render(<App />);`],
    'The page displays the heading "Hello, React!" rendered into the root element.',
    ['Manipulating the DOM directly instead of using state.', 'Starting a project without a build tool or framework.'],
    ['Think in components and state.', 'Use the React documentation at react.dev as the main reference.'],
    ['React renders UI as a function of state.', 'Components are the building blocks.']),

  t('Components', 'Beginner',
    'A component is a reusable function that returns JSX and can be composed with other components to build a UI.',
    ['Component names must start with a capital letter so React can tell them from HTML tags. Components receive props, can hold state and can be nested and reused anywhere.',
     'Keep components small and focused. When a component grows several responsibilities, split it into smaller components.'],
    ['tsx', `function Card({ title }: { title: string }) {
  return <div className="card">{title}</div>;
}`],
    ['tsx', `function Avatar({ name }: { name: string }) {
  return <span className="avatar">{name[0]}</span>;
}

function UserRow({ name }: { name: string }) {
  return (
    <div>
      <Avatar name={name} />
      <strong>{name}</strong>
    </div>
  );
}`],
    'UserRow renders a circle with the first letter followed by the bold user name.',
    ['Defining components inside other components, which resets their state on every render.', 'Lowercase component names.'],
    ['One component, one responsibility.', 'Define components at module top level.'],
    ['Components are functions returning JSX.', 'Compose small components into bigger ones.']),

  t('JSX', 'Beginner',
    'JSX is a syntax extension that lets you write HTML-like markup inside JavaScript, compiled into function calls.',
    ['Use curly braces to embed any JavaScript expression. Attributes use camelCase (className, htmlFor, onClick), a component must return a single root (or a fragment), and all tags must be closed.',
     'JSX escapes embedded values by default, which helps prevent XSS. dangerouslySetInnerHTML bypasses this and must be avoided with untrusted data.'],
    ['tsx', `const element = <h1 className="title">{expression}</h1>;
<>
  <Child />
  <Child />
</>`],
    ['tsx', `function Profile() {
  const name = "Asha";
  const skills = ["React", "CSS"];
  return (
    <>
      <h1 className="title">Hello, {name.toUpperCase()}</h1>
      <p>You know {skills.length} skills.</p>
      <label htmlFor="bio">Bio</label>
      <input id="bio" disabled />
    </>
  );
}`],
    'Renders "Hello, ASHA", "You know 2 skills." and a disabled input with a label.',
    ['Using class instead of className.', 'Putting statements such as if or for inside curly braces.'],
    ['Use fragments to avoid extra wrapper divs.', 'Treat JSX as expressions.'],
    ['JSX compiles to JavaScript calls.', 'Curly braces hold expressions.']),

  t('Props', 'Beginner',
    'Props are read-only inputs passed from a parent component to a child, similar to function arguments.',
    ['Props flow down the tree. Destructure them in the parameter list, give optional props defaults and pass children through the special children prop.',
     'Never modify props. If a component needs to change data, it should ask the parent through a callback prop or keep its own state.'],
    ['tsx', `interface Props { label: string; primary?: boolean; children?: React.ReactNode }
function Button({ label, primary = false, children }: Props) { }`],
    ['tsx', `function Badge({ text, tone = "info" }: { text: string; tone?: "info" | "warn" }) {
  return <span className={"badge badge-" + tone}>{text}</span>;
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return <section><h2>{title}</h2>{children}</section>;
}

<Panel title="Status"><Badge text="Online" /></Panel>`],
    'A Status section containing an "Online" badge with the info style.',
    ['Mutating props.', 'Passing many unrelated props instead of grouping them.'],
    ['Keep prop lists short.', 'Use children for composition.'],
    ['Props are read-only inputs.', 'Data flows down, events flow up through callbacks.']),

  t('State', 'Beginner',
    'State is data that a component remembers between renders; changing it makes React re-render the component.',
    ['Regular variables reset on each render, but state is preserved by React. State updates are scheduled and batched, so the new value is available on the next render rather than immediately.',
     'Keep state minimal, avoid duplicating derived values and lift state up to the nearest common parent when siblings need it.'],
    ['tsx', `const [value, setValue] = useState(initial);
setValue(next);
setValue(prev => prev + 1);`],
    ['tsx', `function Likes() {
  const [likes, setLikes] = useState(0);
  return (
    <button onClick={() => setLikes(n => n + 1)}>
      {likes} likes
    </button>
  );
}`],
    'The button label increases by one with every click.',
    ['Mutating state objects or arrays directly.', 'Reading state right after setting it and expecting the new value.'],
    ['Use the functional update form when the next value depends on the previous.', 'Derive values instead of storing them.'],
    ['State persists across renders.', 'Update state immutably.'],
    { demo: 'counter' }),

  t('useState', 'Beginner',
    'useState is the hook that adds a state variable and its setter to a function component.',
    ['useState(initial) returns an array with the current value and an updater. The initial value is used only on the first render; pass a function for expensive initial computations (lazy initialization).',
     'To update objects and arrays, create new copies with spread. Setting state to the same value skips a re-render.'],
    ['tsx', `const [state, setState] = useState<Type>(initialValue);
const [data, setData] = useState(() => expensive());`],
    ['tsx', `function Todos() {
  const [items, setItems] = useState<string[]>([]);
  const [text, setText] = useState("");
  const add = () => {
    if (!text.trim()) return;
    setItems(prev => [...prev, text]);
    setText("");
  };
  return (
    <>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={add}>Add</button>
      <ul>{items.map(i => <li key={i}>{i}</li>)}</ul>
    </>
  );
}`],
    'Typing text and pressing Add appends it to the list and clears the input.',
    ['Using items.push() and calling setItems with the same array.', 'Calling hooks conditionally.'],
    ['Call hooks only at the top level.', 'Use lazy initializers for heavy work.'],
    ['useState returns [value, setter].', 'New array and object references trigger updates.']),

  t('useEffect', 'Intermediate',
    'useEffect runs side effects such as fetching data, subscriptions and timers after React has rendered and committed changes.',
    ['The dependency array controls when the effect re-runs: an empty array runs once after mount, listed values re-run when they change, and omitting it runs after every render. The returned cleanup function runs before the next effect and on unmount.',
     'In development StrictMode mounts, unmounts and mounts again to expose missing cleanup. Do not use effects to compute values that can be derived during rendering.'],
    ['tsx', `useEffect(() => {
  // effect
  return () => { /* cleanup */ };
}, [dependencies]);`],
    ['tsx', `function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return <p>{time.toLocaleTimeString()}</p>;
}`],
    'A clock updates every second and the interval is cleared when the component unmounts.',
    ['Missing dependencies, causing stale values.', 'Fetching data without handling race conditions or cleanup.'],
    ['Always clean up subscriptions and timers.', 'Prefer event handlers or derived values over effects when possible.'],
    ['Effects synchronize with external systems.', 'Dependencies decide when effects re-run.']),

  t('useRef', 'Intermediate',
    'useRef returns a mutable object whose .current value persists across renders without causing re-renders.',
    ['Refs are used to access DOM nodes (focus an input, measure size) and to store values that should not trigger rendering, such as timer ids or previous values.',
     'Changing ref.current does not update the UI. Do not read or write refs during rendering, only in effects and event handlers.'],
    ['tsx', `const inputRef = useRef<HTMLInputElement>(null);
inputRef.current?.focus();`],
    ['tsx', `function FocusInput() {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <>
      <input ref={ref} placeholder="Type here" />
      <button onClick={() => ref.current?.focus()}>Focus</button>
    </>
  );
}`],
    'Clicking the button moves keyboard focus into the text input.',
    ['Using refs instead of state for values that appear in the UI.', 'Reading ref.current during render.'],
    ['Use state for UI data and refs for imperative handles.', 'Always null-check DOM refs.'],
    ['Refs persist without re-rendering.', 'They give access to DOM nodes.']),

  t('useMemo', 'Advanced',
    'useMemo caches the result of an expensive calculation between renders until its dependencies change.',
    ['It is a performance optimization, not a semantic guarantee: React may discard the cache. Use it for genuinely expensive computations or to keep stable object references passed to memoized children.',
     'Measure first. Memoizing cheap work adds overhead and complexity, and the React Compiler can handle many cases automatically.'],
    ['tsx', `const value = useMemo(() => compute(a, b), [a, b]);`],
    ['tsx', `function ProductList({ products, query }: { products: Product[]; query: string }) {
  const visible = useMemo(
    () => products.filter(p => p.name.toLowerCase().includes(query.toLowerCase())),
    [products, query],
  );
  return <ul>{visible.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}`],
    'The filtered list is recomputed only when products or query change, not on unrelated renders.',
    ['Wrapping everything in useMemo prematurely.', 'Leaving out dependencies.'],
    ['Profile before optimizing.', 'Use it for stable references and heavy calculations.'],
    ['useMemo caches computed values.', 'It is an optimization hint, not a guarantee.']),

  t('useCallback', 'Advanced',
    'useCallback returns a memoized function that keeps the same identity between renders until its dependencies change.',
    ['A new function is created on every render, which breaks React.memo on children that receive it as a prop. useCallback keeps the reference stable.',
     'It only helps when paired with React.memo or when the function is a dependency of another hook. Otherwise it has no benefit.'],
    ['tsx', `const handle = useCallback((id: number) => {
  // use id
}, [dependencies]);`],
    ['tsx', `const Row = React.memo(function Row({ id, onSelect }: { id: number; onSelect: (id: number) => void }) {
  return <li onClick={() => onSelect(id)}>Row {id}</li>;
});

function List() {
  const [selected, setSelected] = useState<number | null>(null);
  const onSelect = useCallback((id: number) => setSelected(id), []);
  return <ul>{[1, 2, 3].map(id => <Row key={id} id={id} onSelect={onSelect} />)}</ul>;
}`],
    'Rows do not re-render when selected changes because onSelect keeps the same identity.',
    ['Using useCallback everywhere with no memoized consumers.', 'Stale closures from missing dependencies.'],
    ['Pair with React.memo.', 'Use the functional state update form to keep dependency lists short.'],
    ['useCallback memoizes functions.', 'It is useful only with memoized consumers or hook dependencies.']),

  t('useContext', 'Intermediate',
    'useContext reads the nearest value of a React context, letting deep components access shared data without passing props through every level.',
    ['Create a context with createContext, provide a value with a Provider and consume it with useContext. All consumers re-render when the provided value changes.',
     'Use context for low-frequency global data such as theme, locale or the signed-in user, and memoize the provider value.'],
    ['tsx', `const ThemeContext = createContext<"light" | "dark">("light");
const theme = useContext(ThemeContext);`],
    ['tsx', `const ThemeContext = createContext<"light" | "dark">("light");

function Toolbar() {
  const theme = useContext(ThemeContext);
  return <div className={"toolbar-" + theme}>Theme: {theme}</div>;
}

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Toolbar />
    </ThemeContext.Provider>
  );
}`],
    'The Toolbar shows "Theme: dark" without receiving any theme prop.',
    ['Putting rapidly changing values in context.', 'Creating the provider value inline on every render.'],
    ['Split contexts by concern.', 'Wrap context access in a custom hook.'],
    ['Context shares data without prop drilling.', 'Consumers re-render when the value changes.']),

  t('Custom Hooks', 'Intermediate',
    'A custom hook is a function whose name starts with use and that calls other hooks to share stateful logic between components.',
    ['Custom hooks reuse logic, not state: each component calling the hook gets its own independent state. They let you hide implementation details like subscriptions behind a simple interface.',
     'Follow the rules of hooks inside them and return whatever API is most convenient: a value, a tuple or an object.'],
    ['tsx', `function useThing(arg) {
  const [state, setState] = useState();
  useEffect(() => { /* ... */ }, [arg]);
  return state;
}`],
    ['tsx', `function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try { const raw = localStorage.getItem(key); return raw ? (JSON.parse(raw) as T) : initial; }
    catch { return initial; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]);
  return [value, setValue] as const;
}

const [theme, setTheme] = useLocalStorage("theme", "light");`],
    'theme persists across page reloads because useLocalStorage syncs it to storage.',
    ['Naming a hook without the use prefix.', 'Expecting two components to share state just because they use the same hook.'],
    ['Extract a hook when logic repeats or components get long.', 'Keep hooks focused.'],
    ['Custom hooks share logic, not state.', 'The use prefix enables lint rules.']),

  t('Event Handling', 'Beginner',
    'React handles events with camelCase props such as onClick and onChange that receive synthetic event objects.',
    ['Pass a function, not a function call: onClick={handle}, not onClick={handle()}. Synthetic events wrap native events and provide the same interface across browsers.',
     'Use event.preventDefault() to stop default behavior such as form submission, and pass extra arguments with an arrow wrapper.'],
    ['tsx', `<button onClick={handleClick}>Click</button>
<form onSubmit={(e) => { e.preventDefault(); }}>`],
    ['tsx', `function Form() {
  const [msg, setMsg] = useState("");
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMsg("Submitted without a page reload");
  };
  return (
    <form onSubmit={onSubmit}>
      <button type="submit">Send</button>
      <p>{msg}</p>
    </form>
  );
}`],
    'Pressing Send shows the message and the page does not reload.',
    ['Calling the handler during render (onClick={fn()}).', 'Forgetting preventDefault on forms.'],
    ['Name handlers handleX or onX.', 'Keep handlers small.'],
    ['Pass function references to events.', 'preventDefault stops default browser actions.']),

  t('Conditional Rendering', 'Beginner',
    'Conditional rendering shows different JSX depending on state or props, using if statements, ternaries and the && operator.',
    ['Use a ternary for either-or output and && for show-or-nothing. Beware that 0 && <X /> renders the number 0, so convert to boolean first.',
     'Returning null from a component renders nothing. Early returns keep components readable.'],
    ['tsx', `{isLoggedIn ? <Dashboard /> : <Login />}
{hasItems && <List />}
{count > 0 && <Badge />}`],
    ['tsx', `function Notice({ loading, error }: { loading: boolean; error?: string }) {
  if (loading) return <p>Loading...</p>;
  if (error) return <p role="alert">{error}</p>;
  return <p>All good</p>;
}`],
    'Shows Loading..., an error alert, or "All good" depending on props.',
    ['Using items.length && <List /> which can render 0.', 'Nested ternaries that are hard to read.'],
    ['Use early returns for loading and error states.', 'Compare with > 0 explicitly.'],
    ['Use if, ternary or && inside JSX.', 'Return null to render nothing.']),

  t('Lists and Keys', 'Beginner',
    'Lists are rendered by mapping arrays to elements, and each item needs a stable, unique key.',
    ['Keys let React identify which items changed, were added or removed. Use a stable id from your data. Index keys cause bugs when items are reordered, inserted or removed.',
     'Keys are not passed as props and only need to be unique among siblings.'],
    ['tsx', `{items.map(item => (
  <li key={item.id}>{item.name}</li>
))}`],
    ['tsx', `const courses = [
  { id: "html", name: "HTML" },
  { id: "css", name: "CSS" },
  { id: "js", name: "JavaScript" },
];
function CourseList() {
  return <ul>{courses.map(c => <li key={c.id}>{c.name}</li>)}</ul>;
}`],
    'A bullet list of HTML, CSS and JavaScript.',
    ['Using array index or Math.random() as the key.', 'Forgetting the key prop and ignoring the console warning.'],
    ['Use database ids as keys.', 'Keep keys on the outermost element returned from map.'],
    ['Keys identify list items across renders.', 'Avoid index keys for dynamic lists.']),

  t('Forms', 'Intermediate',
    'Forms in React gather user input and submit it, using either controlled inputs (state-driven) or uncontrolled inputs (read through refs or FormData).',
    ['A form needs onSubmit, labeled inputs and validation feedback. For simple forms, FormData read in the submit handler is the least code, while controlled inputs are better for live validation.',
     'Always associate labels with inputs, disable the submit button while sending and show errors near the field.'],
    ['tsx', `<form onSubmit={handleSubmit}>
  <label htmlFor="email">Email</label>
  <input id="email" name="email" type="email" required />
  <button type="submit">Save</button>
</form>`],
    ['tsx', `function Signup() {
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    console.log(data.get("email"));
  };
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" required />
      <button type="submit">Join</button>
    </form>
  );
}`],
    'Submitting logs the entered email; invalid emails are blocked by the browser.',
    ['Missing label associations.', 'Not preventing the default submit.'],
    ['Validate on both client and server.', 'Show error messages with role="alert".'],
    ['Handle submit with preventDefault.', 'FormData is a lightweight way to read values.']),

  t('Controlled Components', 'Intermediate',
    'A controlled component is a form element whose value is driven by React state and updated through onChange.',
    ['The input shows value from state and every keystroke calls a handler that updates that state, making React the single source of truth. This allows instant validation, formatting and conditional UI.',
     'If you set value without onChange, the field becomes read-only. Initialize state with an empty string, not undefined, to avoid switching between controlled and uncontrolled.'],
    ['tsx', `const [name, setName] = useState("");
<input value={name} onChange={e => setName(e.target.value)} />`],
    ['tsx', `function Username() {
  const [name, setName] = useState("");
  const valid = name.length >= 3;
  return (
    <>
      <input value={name} onChange={e => setName(e.target.value)} aria-invalid={!valid} />
      <p>{valid ? "Looks good" : "At least 3 characters"}</p>
    </>
  );
}`],
    'The hint under the input updates instantly while typing.',
    ['Using value without onChange.', 'Starting with undefined state.'],
    ['Derive validation from state.', 'Use one handler for many fields with the name attribute.'],
    ['State is the single source of truth.', 'Every input change updates state.'],
    { demo: 'form' }),

  t('React Router', 'Intermediate',
    'React Router adds client-side routing to React apps, mapping URLs to components without full page reloads.',
    ['Wrap the app in BrowserRouter, define Routes and Route elements and navigate with Link or NavLink. Dynamic segments such as /users/:id are read with useParams and navigation can be done in code with useNavigate.',
     'Nested routes render child routes through Outlet and allow shared layouts. Always include a catch-all route for 404 pages.'],
    ['tsx', `<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/users/:id" element={<User />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
</BrowserRouter>`],
    ['tsx', `import { Link, useParams } from "react-router-dom";

function User() {
  const { id } = useParams();
  return <h1>User {id}</h1>;
}

function Nav() {
  return <nav><Link to="/">Home</Link> <Link to="/users/42">User 42</Link></nav>;
}`],
    'Visiting /users/42 renders "User 42" without reloading the page.',
    ['Using anchor tags instead of Link, causing full reloads.', 'Forgetting a server rewrite so deep links return 404 in production.'],
    ['Use NavLink for active styles.', 'Configure the host to serve index.html for all routes.'],
    ['Routes map URLs to components.', 'Link navigates without reloading.']),

  t('Context API', 'Intermediate',
    'The Context API combined with state lets you build lightweight global stores such as theme, auth or cart providers.',
    ['A provider component holds state and exposes it through context. A custom hook wraps useContext and throws an error when used outside the provider, which makes mistakes obvious.',
     'Splitting state and dispatch into separate contexts, or memoizing the value, limits unnecessary re-renders.'],
    ['tsx', `const CartContext = createContext<CartValue | null>(null);
function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}`],
    ['tsx', `function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<string[]>([]);
  const value = useMemo(() => ({
    items,
    add: (name: string) => setItems(prev => [...prev, name]),
  }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}`],
    'Any component under CartProvider can read the items and add new ones through useCart().',
    ['Putting every piece of state in one giant context.', 'Not memoizing the provider value.'],
    ['Create a custom hook per context.', 'Keep contexts small.'],
    ['Provider plus hook is the common pattern.', 'Memoize values to reduce re-renders.']),

  t('State Management', 'Advanced',
    'State management is how an app organizes, shares and updates state: local state, lifted state, context, reducers and external libraries.',
    ['Start with local state, lift it up when siblings need it, then use useReducer for complex transitions and Context for shared data. External libraries such as Zustand, Redux Toolkit and TanStack Query fit larger apps.',
     'Separate server state (data fetched from APIs, which needs caching and revalidation) from client state (UI state like modals). TanStack Query is designed for server state.'],
    ['tsx', `const [state, dispatch] = useReducer(reducer, initialState);
dispatch({ type: "add", payload: item });`],
    ['tsx', `type Action = { type: "inc" } | { type: "dec" } | { type: "reset" };
function reducer(state: number, action: Action): number {
  switch (action.type) {
    case "inc": return state + 1;
    case "dec": return state - 1;
    case "reset": return 0;
  }
}
function Counter() {
  const [count, dispatch] = useReducer(reducer, 0);
  return <button onClick={() => dispatch({ type: "inc" })}>{count}</button>;
}`],
    'Each click dispatches an inc action and the reducer returns the next count.',
    ['Reaching for a global store before it is needed.', 'Mixing server cache data with UI state.'],
    ['Keep state as close as possible to where it is used.', 'Use a data-fetching library for server state.'],
    ['Choose the simplest tool that works.', 'Separate server state from UI state.']),

  t('Component Lifecycle', 'Intermediate',
    'A component goes through mounting, updating and unmounting; in function components these phases are handled with hooks, mainly useEffect.',
    ['Mount: the component renders for the first time and effects run. Update: state or props change, React re-renders and re-runs effects whose dependencies changed. Unmount: cleanup functions run.',
     'Class components used componentDidMount, componentDidUpdate and componentWillUnmount, which useEffect replaces with one concept based on dependencies.'],
    ['tsx', `useEffect(() => { /* mount + when deps change */
  return () => { /* unmount + before next effect */ };
}, [deps]);`],
    ['tsx', `function Logger({ name }: { name: string }) {
  useEffect(() => {
    console.log("effect for", name);
    return () => console.log("cleanup for", name);
  }, [name]);
  return <p>{name}</p>;
}`],
    'Changing name logs the cleanup for the old value, then runs the effect for the new one.',
    ['Thinking in lifecycle methods instead of synchronization.', 'Missing cleanup for subscriptions.'],
    ['Describe what to synchronize, not when to run.', 'Test with StrictMode on.'],
    ['Mount, update, unmount.', 'useEffect cleanup covers unmounting.']),

  t('Performance Optimization', 'Advanced',
    'React performance work reduces unnecessary renders and expensive work using memoization, code splitting, virtualization and good state placement.',
    ['First measure with the React DevTools Profiler. Typical wins: moving state down, splitting large components, React.memo for pure children, lazy loading routes with React.lazy and Suspense, and virtualizing long lists.',
     'Avoid creating large objects in render when they are passed to memoized children, and keep keys stable. Do not optimize before you see a real problem.'],
    ['tsx', `const Chart = React.lazy(() => import("./Chart"));
<Suspense fallback={<p>Loading...</p>}>
  <Chart />
</Suspense>`],
    ['tsx', `const Item = React.memo(function Item({ label }: { label: string }) {
  console.log("render", label);
  return <li>{label}</li>;
});

const Settings = React.lazy(() => import("./Settings"));

function App() {
  return (
    <Suspense fallback={<p>Loading settings...</p>}>
      <Settings />
    </Suspense>
  );
}`],
    'Settings is downloaded only when it first renders, and Item skips re-rendering when its label is unchanged.',
    ['Memoizing everything without measuring.', 'Rendering thousands of DOM nodes in a list.'],
    ['Profile first.', 'Split code by route.'],
    ['Measure, then optimize.', 'Lazy loading and memo cut work.']),

  t('React Best Practices', 'Intermediate',
    'React best practices are conventions that keep components predictable, testable and maintainable as an app grows.',
    ['Keep components pure: the same props and state should produce the same JSX, with side effects only in handlers and effects. Colocate related files, derive data instead of syncing state, and avoid prop drilling with composition.',
     'Use TypeScript, linting (including eslint-plugin-react-hooks), accessible markup and error boundaries. Write tests that interact with the UI the way a user would.'],
    ['tsx', `// Derive instead of syncing
const total = items.reduce((sum, i) => sum + i.price, 0);
// not: const [total, setTotal] = useState(0)`],
    ['tsx', `function Cart({ items }: { items: { id: string; price: number }[] }) {
  const total = items.reduce((sum, i) => sum + i.price, 0); // derived
  return <p aria-live="polite">Total: {total}</p>;
}`],
    'The total is always in sync with items because it is calculated during render.',
    ['Copying props into state.', 'Large components that do everything.'],
    ['Derive data during render.', 'Enable the hooks lint rules.'],
    ['Keep components pure and small.', 'Derive instead of duplicating state.']),
];
