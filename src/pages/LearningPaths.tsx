import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { learningPaths } from '../data/learningPaths';
import { findByTitle, getModule, moduleUrl, topicUrl } from '../data/content';

export default function LearningPaths() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 50);
  }, [hash]);

  return (
    <div className="container-page py-12">
      <h1 className="text-3xl font-bold tracking-tight">Learning Paths</h1>
      <p className="mt-2 max-w-2xl text-navy-600 dark:text-slate-300">Each path lists modules in learning order, with the key lessons to focus on.</p>
      <div className="mt-8 space-y-8">
        {learningPaths.map((p) => (
          <section key={p.id} id={p.id} className="card scroll-mt-24 p-6" aria-labelledby={'h-' + p.id}>
            <div className="flex flex-wrap items-center gap-3"><h2 id={'h-' + p.id} className="text-xl font-bold">{p.title}</h2><span className="chip">{p.audience}</span></div>
            <p className="mt-1 text-navy-600 dark:text-slate-400">{p.description}</p>
            <ol className="mt-5 space-y-4">
              {p.steps.map((s, i) => {
                const m = getModule(s.moduleId);
                if (!m) return null;
                const topics = s.topics.map((title) => findByTitle(s.moduleId, title)).filter((t): t is NonNullable<typeof t> => Boolean(t));
                return (
                  <li key={s.moduleId + i} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-royal-600 text-sm font-semibold text-white" aria-hidden="true">{i + 1}</span>
                    <div>
                      <Link to={moduleUrl(m.id)} className="font-semibold text-royal-700 hover:underline dark:text-royal-300">{m.title}</Link>
                      <div className="mt-1.5 flex flex-wrap gap-2">
                        {topics.map((t) => <Link key={t.id} to={topicUrl(m.id, t.id)} className="rounded-full border border-slate-200 px-3 py-1 text-xs hover:border-royal-500 hover:text-royal-700 dark:border-slate-700 dark:hover:text-royal-300">{t.title}</Link>)}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
