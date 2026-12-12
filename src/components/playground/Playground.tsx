import { useEffect, useState } from 'react';
import { Monitor, Play, RotateCcw, Smartphone, Tablet } from 'lucide-react';

interface Template { name: string; html: string; css: string; js: string }

const templates: Template[] = [
  {
    name: 'Hello World',
    html: '<h1>Hello, playground!</h1>\n<p id="msg">Edit the code and press Run.</p>\n<button id="btn">Click me</button>',
    css: 'body { font-family: system-ui, sans-serif; padding: 24px; color: #0B1B3A; }\nbutton { background: #2457F5; color: white; border: 0; padding: 10px 16px; border-radius: 10px; cursor: pointer; }',
    js: 'const btn = document.getElementById("btn");\nconst msg = document.getElementById("msg");\nbtn.addEventListener("click", () => {\n  msg.textContent = "Button clicked at " + new Date().toLocaleTimeString();\n});',
  },
  {
    name: 'Counter',
    html: '<div class="counter">\n  <button id="dec" aria-label="Decrease">-</button>\n  <span id="count">0</span>\n  <button id="inc" aria-label="Increase">+</button>\n</div>',
    css: 'body { font-family: system-ui, sans-serif; display: grid; place-items: center; height: 100vh; margin: 0; }\n.counter { display: flex; gap: 16px; align-items: center; font-size: 28px; }\nbutton { width: 44px; height: 44px; border-radius: 50%; border: 1px solid #2457F5; background: white; color: #2457F5; font-size: 22px; cursor: pointer; }\nbutton:hover { background: #2457F5; color: white; }',
    js: 'let count = 0;\nconst out = document.getElementById("count");\nconst render = () => { out.textContent = count; };\ndocument.getElementById("inc").onclick = () => { count++; render(); };\ndocument.getElementById("dec").onclick = () => { count--; render(); };',
  },
  {
    name: 'Flexbox Cards',
    html: '<div class="row">\n  <div class="card">One</div>\n  <div class="card">Two</div>\n  <div class="card">Three</div>\n</div>',
    css: 'body { font-family: system-ui, sans-serif; padding: 20px; }\n.row { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }\n.card { flex: 1 1 120px; padding: 24px; text-align: center; border-radius: 14px; background: #EEF3FF; border: 1px solid #B9CDFF; color: #18327F; font-weight: 600; }',
    js: '// Add interactivity: highlight a card when clicked\ndocument.querySelectorAll(".card").forEach(card => {\n  card.addEventListener("click", () => card.style.background = "#2457F5");\n});',
  },
  {
    name: 'Todo List',
    html: '<h2>Todos</h2>\n<form id="form"><input id="text" placeholder="New task" required /><button>Add</button></form>\n<ul id="list"></ul>',
    css: 'body { font-family: system-ui, sans-serif; padding: 20px; max-width: 420px; }\ninput { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 8px; }\nbutton { margin-left: 6px; padding: 8px 14px; border: 0; border-radius: 8px; background: #2457F5; color: white; cursor: pointer; }\nli { padding: 6px 0; cursor: pointer; }\nli.done { text-decoration: line-through; color: #94a3b8; }',
    js: 'const list = document.getElementById("list");\ndocument.getElementById("form").addEventListener("submit", (e) => {\n  e.preventDefault();\n  const input = document.getElementById("text");\n  const li = document.createElement("li");\n  li.textContent = input.value;\n  li.addEventListener("click", () => li.classList.toggle("done"));\n  list.append(li);\n  input.value = "";\n});',
  },
];

const widths = [
  { id: 'mobile', label: 'Mobile', width: '375px', Icon: Smartphone },
  { id: 'tablet', label: 'Tablet', width: '768px', Icon: Tablet },
  { id: 'desktop', label: 'Desktop', width: '100%', Icon: Monitor },
] as const;

function buildDoc(html: string, css: string, js: string) {
  return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>' + css + '</style></head><body>' + html + '<script>try{' + js.replace(/<\/script/gi, '<\\/script') + '}catch(e){document.body.insertAdjacentHTML("beforeend","<pre style=\\"color:#b91c1c;font-size:12px\\">"+String(e)+"</pre>")}<\/script></body></html>';
}

export default function Playground() {
  const [tpl, setTpl] = useState(0);
  const [html, setHtml] = useState(templates[0].html);
  const [css, setCss] = useState(templates[0].css);
  const [js, setJs] = useState(templates[0].js);
  const [doc, setDoc] = useState(() => buildDoc(templates[0].html, templates[0].css, templates[0].js));
  const [tab, setTab] = useState<'html' | 'css' | 'js'>('html');
  const [size, setSize] = useState<(typeof widths)[number]['id']>('desktop');

  useEffect(() => {
    const id = window.setTimeout(() => setDoc(buildDoc(html, css, js)), 700);
    return () => window.clearTimeout(id);
  }, [html, css, js]);

  const load = (i: number) => {
    setTpl(i);
    setHtml(templates[i].html); setCss(templates[i].css); setJs(templates[i].js);
    setDoc(buildDoc(templates[i].html, templates[i].css, templates[i].js));
  };
  const run = () => setDoc(buildDoc(html, css, js));
  const reset = () => load(tpl);

  const editors = { html: [html, setHtml], css: [css, setCss], js: [js, setJs] } as const;
  const [value, setValue] = editors[tab];
  const maxW = widths.find((w) => w.id === size)!.width;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="card overflow-hidden" aria-label="Code editors">
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 p-2 dark:border-slate-700">
          <div role="tablist" aria-label="Editor language" className="flex gap-1">
            {(['html', 'css', 'js'] as const).map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={'rounded-lg px-3 py-1.5 text-sm font-medium ' + (tab === t ? 'bg-royal-600 text-white' : 'text-navy-600 hover:bg-mist dark:text-slate-300 dark:hover:bg-slate-800')}>{t === 'js' ? 'JavaScript' : t.toUpperCase()}</button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <label className="sr-only" htmlFor="tpl">Example template</label>
            <select id="tpl" value={tpl} onChange={(e) => load(Number(e.target.value))} className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900">
              {templates.map((t, i) => <option key={t.name} value={i}>{t.name}</option>)}
            </select>
            <button type="button" className="btn-primary !px-3 !py-1.5" onClick={run}><Play className="h-4 w-4" aria-hidden="true" /> Run</button>
            <button type="button" className="btn-outline !px-3 !py-1.5" onClick={reset}><RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset</button>
          </div>
        </div>
        <textarea
          aria-label={tab.toUpperCase() + ' editor'}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          spellCheck={false}
          className="h-[420px] w-full resize-y bg-white p-4 font-mono text-[13px] leading-6 outline-none dark:bg-slate-900"
        />
      </section>
      <section className="card overflow-hidden" aria-label="Live preview">
        <div className="flex items-center justify-between border-b border-slate-200 p-2 dark:border-slate-700">
          <span className="px-2 text-sm font-semibold">Preview</span>
          <div className="flex gap-1" role="group" aria-label="Preview width">
            {widths.map(({ id, label, Icon }) => (
              <button key={id} type="button" aria-pressed={size === id} onClick={() => setSize(id)} className={'inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium ' + (size === id ? 'bg-royal-50 text-royal-700 dark:bg-royal-900/40 dark:text-royal-200' : 'text-navy-600 hover:bg-mist dark:text-slate-300 dark:hover:bg-slate-800')}><Icon className="h-4 w-4" aria-hidden="true" />{label}</button>
            ))}
          </div>
        </div>
        <div className="flex justify-center bg-mist p-3 dark:bg-slate-800">
          <iframe title="Playground preview" sandbox="allow-scripts allow-forms" srcDoc={doc} style={{ width: maxW, maxWidth: '100%' }} className="h-[420px] rounded-lg bg-white shadow-sm" />
        </div>
      </section>
    </div>
  );
}
