import { Link, useParams } from 'react-router-dom';
import { Check, ClipboardCheck, ArrowRight } from 'lucide-react';
import { getModule, topicKey, topicUrl } from '../data/content';
import { useApp } from '../context/AppContext';
import ProgressBar from '../components/common/ProgressBar';
import Icon from '../components/common/Icon';
import NotFound from './NotFound';

export default function ModulePage() {
  const { moduleId } = useParams();
  const m = getModule(moduleId);
  const { isCompleted, quizScores } = useApp();
  if (!m) return <NotFound />;
  const done = m.topics.filter((t) => isCompleted(topicKey(m.id, t.id))).length;
  const score = quizScores[m.id];
  const groups = m.groups.length ? m.groups : [''];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-8">
      <nav aria-label="Breadcrumb" className="text-sm text-navy-500 dark:text-slate-400"><Link to="/explore" className="hover:text-royal-700">Topics</Link> / <span aria-current="page">{m.title}</span></nav>
      <div className="mt-4 flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-royal-50 text-royal-600 dark:bg-royal-900/40"><Icon name={m.icon} className="h-6 w-6" /></span>
        <div><h1 className="text-3xl font-bold tracking-tight">{m.title}</h1><p className="mt-1 text-navy-600 dark:text-slate-300">{m.description}</p></div>
      </div>
      <div className="card mt-6 p-4">
        <div className="mb-2 flex justify-between text-sm"><span className="font-medium">Your progress</span><span>{done} / {m.topics.length} lessons</span></div>
        <ProgressBar value={(done / m.topics.length) * 100} label={m.title + ' progress'} />
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to={topicUrl(m.id, m.topics[0].id)} className="btn-primary">Start with {m.topics[0].title}</Link>
          <Link to={`/quiz/${m.id}`} className="btn-outline"><ClipboardCheck className="h-4 w-4" aria-hidden="true" /> Knowledge check{score ? ` (best ${score.score}/${score.total})` : ''}</Link>
        </div>
      </div>
      {groups.map((g) => (
        <section key={g || 'all'} className="mt-8">
          {g && <h2 className="mb-3 text-xl font-bold">{g}</h2>}
          <ul className="card divide-y divide-slate-200 dark:divide-slate-800">
            {m.topics.filter((t) => (t.group ?? '') === g).map((t) => (
              <li key={t.id}>
                <Link to={topicUrl(m.id, t.id)} className="flex items-center gap-3 px-4 py-3 hover:bg-mist dark:hover:bg-slate-800">
                  <span className={'flex h-6 w-6 items-center justify-center rounded-full border ' + (isCompleted(topicKey(m.id, t.id)) ? 'border-green-600 bg-green-600 text-white' : 'border-slate-300 dark:border-slate-600')}>{isCompleted(topicKey(m.id, t.id)) && <Check className="h-3.5 w-3.5" aria-label="Completed" />}</span>
                  <span className="flex-1 font-medium">{t.title}</span>
                  <span className="hidden text-xs text-navy-500 sm:inline dark:text-slate-400">{t.level} · {t.readingMinutes} min</span>
                  <ArrowRight className="h-4 w-4 text-navy-500" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
