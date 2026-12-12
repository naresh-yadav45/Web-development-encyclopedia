import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { alongTheWay, roadmap } from '../data/roadmap';
import { getModule, moduleUrl } from '../data/content';
import { useApp } from '../context/AppContext';
import ProgressBar from '../components/common/ProgressBar';

export default function Roadmap() {
  const { isCompleted } = useApp();
  const stages = ['Foundations', 'Frontend', 'Backend', 'Production'] as const;
  return (
    <div className="container-page py-12">
      <h1 className="text-3xl font-bold tracking-tight">Learning Roadmap</h1>
      <p className="mt-2 max-w-2xl text-navy-600 dark:text-slate-300">A beginner-to-advanced route through web development. Each step opens its module.</p>
      <div className="mt-10 space-y-10">
        {stages.map((stage) => (
          <section key={stage} aria-label={stage}>
            <h2 className="mb-4 text-xl font-bold">{stage}</h2>
            <ol className="relative space-y-4 border-l-2 border-royal-200 pl-6 dark:border-royal-800">
              {roadmap.filter((s) => s.stage === stage).map((s) => {
                const m = getModule(s.moduleId)!;
                const done = m.topics.filter((t) => isCompleted(m.id + '/' + t.id)).length;
                return (
                  <li key={s.moduleId} className="relative">
                    <span className="absolute -left-[33px] top-5 h-3.5 w-3.5 rounded-full border-2 border-royal-600 bg-white dark:bg-slate-950" aria-hidden="true" />
                    <Link to={moduleUrl(m.id)} className="card-hover block p-5">
                      <div className="flex items-center justify-between gap-3"><h3 className="text-lg font-semibold">{s.title}</h3><ArrowRight className="h-4 w-4 text-royal-600" aria-hidden="true" /></div>
                      <p className="mt-1 text-sm text-navy-600 dark:text-slate-400">{s.summary}</p>
                      <div className="mt-3 flex items-center gap-3"><div className="flex-1"><ProgressBar value={(done / m.topics.length) * 100} label={s.title + ' progress'} /></div><span className="text-xs text-navy-500 dark:text-slate-400">{done}/{m.topics.length}</span></div>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
        <section aria-label="Along the way">
          <h2 className="mb-4 text-xl font-bold">Learn along the way</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {alongTheWay.map((a) => (
              <Link key={a.moduleId} to={moduleUrl(a.moduleId)} className="card-hover p-5"><h3 className="font-semibold">{a.title}</h3><p className="mt-1 text-sm text-navy-600 dark:text-slate-400">{a.summary}</p></Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
