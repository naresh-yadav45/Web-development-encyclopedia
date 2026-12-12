import { useState, type ReactNode } from 'react';
import type { DemoKind } from '../../types';

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="card my-4 p-4">
      <p className="mb-3 text-sm font-semibold text-navy dark:text-white">{title}</p>
      {children}
    </div>
  );
}

function Select<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: T[]; onChange: (v: T) => void }) {
  return (
    <label className="flex flex-col gap-1 text-xs font-medium text-navy-600 dark:text-slate-300">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value as T)} className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

const box = 'flex h-12 min-w-[3rem] items-center justify-center rounded-lg bg-royal-600 px-3 text-sm font-semibold text-white';

function FlexboxDemo() {
  const [dir, setDir] = useState('row');
  const [justify, setJustify] = useState('flex-start');
  const [align, setAlign] = useState('stretch');
  const [wrap, setWrap] = useState('nowrap');
  const [gap, setGap] = useState(8);
  const css = `.container {\n  display: flex;\n  flex-direction: ${dir};\n  justify-content: ${justify};\n  align-items: ${align};\n  flex-wrap: ${wrap};\n  gap: ${gap}px;\n}`;
  return (
    <Frame title="Interactive Flexbox playground">
      <div className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
        <Select label="flex-direction" value={dir} options={['row', 'row-reverse', 'column', 'column-reverse']} onChange={setDir} />
        <Select label="justify-content" value={justify} options={['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly']} onChange={setJustify} />
        <Select label="align-items" value={align} options={['stretch', 'flex-start', 'center', 'flex-end']} onChange={setAlign} />
        <Select label="flex-wrap" value={wrap} options={['nowrap', 'wrap']} onChange={setWrap} />
        <label className="flex flex-col gap-1 text-xs font-medium text-navy-600 dark:text-slate-300">
          gap: {gap}px
          <input type="range" min={0} max={32} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="accent-royal-600" />
        </label>
      </div>
      <div className="h-48 overflow-auto rounded-lg border border-dashed border-royal-300 bg-royal-50 p-2 dark:bg-slate-800" style={{ display: 'flex', flexDirection: dir as 'row', justifyContent: justify, alignItems: align, flexWrap: wrap as 'wrap', gap }}>
        {['A', 'B', 'C', 'D', 'E'].map((x, i) => <div key={x} className={box} style={{ height: 40 + (i % 3) * 14 }}>{x}</div>)}
      </div>
      <pre className="mt-3 overflow-x-auto rounded-lg bg-mist p-3 text-xs dark:bg-slate-800">{css}</pre>
    </Frame>
  );
}

function GridDemo() {
  const [cols, setCols] = useState(3);
  const [gap, setGap] = useState(12);
  const [mode, setMode] = useState('repeat(n, 1fr)');
  const template = mode === 'repeat(n, 1fr)' ? `repeat(${cols}, 1fr)` : mode === 'auto-fit minmax' ? 'repeat(auto-fit, minmax(110px, 1fr))' : '120px 1fr 2fr';
  const css = `.grid {\n  display: grid;\n  grid-template-columns: ${template};\n  gap: ${gap}px;\n}`;
  return (
    <Frame title="Interactive Grid playground">
      <div className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Select label="template" value={mode} options={['repeat(n, 1fr)', 'auto-fit minmax', '120px 1fr 2fr']} onChange={setMode} />
        <label className="flex flex-col gap-1 text-xs font-medium text-navy-600 dark:text-slate-300">
          columns: {cols}
          <input type="range" min={1} max={6} value={cols} disabled={mode !== 'repeat(n, 1fr)'} onChange={(e) => setCols(Number(e.target.value))} className="accent-royal-600" />
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-navy-600 dark:text-slate-300">
          gap: {gap}px
          <input type="range" min={0} max={32} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="accent-royal-600" />
        </label>
      </div>
      <div className="rounded-lg border border-dashed border-royal-300 bg-royal-50 p-2 dark:bg-slate-800" style={{ display: 'grid', gridTemplateColumns: template, gap }}>
        {Array.from({ length: 8 }, (_, i) => <div key={i} className={box}>{i + 1}</div>)}
      </div>
      <pre className="mt-3 overflow-x-auto rounded-lg bg-mist p-3 text-xs dark:bg-slate-800">{css}</pre>
    </Frame>
  );
}

function CounterDemo() {
  const [count, setCount] = useState(0);
  return (
    <Frame title="Try it: state in action">
      <div className="flex items-center gap-3">
        <button type="button" className="btn-outline" onClick={() => setCount((c) => c - 1)} aria-label="Decrease">-</button>
        <span className="min-w-[3ch] text-center text-2xl font-bold" aria-live="polite">{count}</span>
        <button type="button" className="btn-primary" onClick={() => setCount((c) => c + 1)} aria-label="Increase">+</button>
        <button type="button" className="btn-ghost" onClick={() => setCount(0)}>Reset</button>
      </div>
      <p className="mt-2 text-xs text-navy-500 dark:text-slate-400">Each click calls setCount with a function, and React re-renders with the new value.</p>
    </Frame>
  );
}

function ToggleDemo() {
  const [loggedIn, setLoggedIn] = useState(false);
  return (
    <Frame title="Try it: conditional rendering">
      <button type="button" className="btn-outline" onClick={() => setLoggedIn((v) => !v)}>{loggedIn ? 'Log out' : 'Log in'}</button>
      <p className="mt-3 rounded-lg bg-mist p-3 text-sm dark:bg-slate-800">{loggedIn ? 'Welcome back! This is the dashboard.' : 'Please log in to see your dashboard.'}</p>
    </Frame>
  );
}

function FormDemo() {
  const [name, setName] = useState('');
  const valid = name.trim().length >= 3;
  return (
    <Frame title="Try it: a controlled input">
      <label htmlFor="demo-name" className="mb-1 block text-sm font-medium">Username</label>
      <input id="demo-name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!valid && name.length > 0} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900" placeholder="Type at least 3 characters" />
      <p className={'mt-2 text-sm ' + (valid ? 'text-green-600' : 'text-navy-500 dark:text-slate-400')}>{valid ? 'Looks good: ' + name.trim() : 'State value: "' + name + '" (' + name.length + ' characters)'}</p>
    </Frame>
  );
}

export default function Demo({ kind }: { kind: DemoKind }) {
  switch (kind) {
    case 'flexbox': return <FlexboxDemo />;
    case 'grid': return <GridDemo />;
    case 'counter': return <CounterDemo />;
    case 'toggle': return <ToggleDemo />;
    case 'form': return <FormDemo />;
  }
}
