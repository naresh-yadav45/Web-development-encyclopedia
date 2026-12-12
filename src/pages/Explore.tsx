import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { modules, moduleUrl } from '../data/content';
import Icon from '../components/common/Icon';
import ProgressBar from '../components/common/ProgressBar';
import { useApp } from '../context/AppContext';
import type { Level } from '../types';

export default function Explore() {
  const { isCompleted } = useApp();
  const [q, setQ] = useState('');
  const [level, setLevel] = useState<'All' | Level>('All');
  const list = useMemo(
    () => modules.filter((m) => (level === 'All' || m.level === level) && (m.title + ' ' + m.description).toLowerCase().includes(q.toLowerCase())),
    [q, level],
  );

  return (
    <div className="container-page py-12">
      <h1 className="text-3xl font-bold tracking-tight">Explore Topics</h1>
      <p className="mt-2 max-w-2xl text-navy-600 dark:text-slate-300">Browse every technology module. Each one has structured lessons and a knowledge check.</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-500" aria-hidden="true" />
          <input aria-label="Filter modules" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter modules" className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-900" />
        </div>
        <div role="group" aria-label="Filter by level" className="flex gap-1">
          {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((l) => (
            <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)} className={'rounded-lg px-3 py-1.5 text-sm font-medium ' + (level === l ? 'bg-royal-600 text-white' : 'text-navy-600 hover:bg-mist dark:text-slate-300 dark:hover:bg-slate-800')}>{l}</button>
          ))}
        </div>
      </div>
      {list.length === 0 ? (
        <p className="mt-10 rounded-xl bg-mist p-8 text-center text-navy-600 dark:bg-slate-900 dark:text-slate-300">No modules match your filter. Try clearing the search or level.</p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((m) => {
            const done = m.topics.filter((t) => isCompleted(m.id + '/' + t.id)).length;
            return (
              <Link key={m.id} to={moduleUrl(m.id)} className="card-hover flex flex-col p-5">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-50 text-royal-600 dark:bg-royal-900/40"><Icon name={m.icon} className="h-5 w-5" /></span>
                  <span className="chip">{m.level}</span>
                </div>
                <h2 className="mt-4 text-lg font-semibold">{m.title}</h2>
                <p className="mt-1 flex-1 text-sm text-navy-600 dark:text-slate-400">{m.short}</p>
                <div className="mt-4"><ProgressBar value={(done / m.topics.length) * 100} label={m.title + ' progress'} /><p className="mt-1.5 text-xs text-navy-500 dark:text-slate-400">{done} of {m.topics.length} lessons completed</p></div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
