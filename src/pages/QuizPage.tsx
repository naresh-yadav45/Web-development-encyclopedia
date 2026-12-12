import { Link, useParams } from 'react-router-dom';
import { getModule, moduleUrl } from '../data/content';
import Quiz from '../components/common/Quiz';
import NotFound from './NotFound';

export default function QuizPage() {
  const { moduleId } = useParams();
  const m = getModule(moduleId);
  if (!m) return <NotFound />;
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-8">
      <nav aria-label="Breadcrumb" className="text-sm text-navy-500 dark:text-slate-400"><Link to={moduleUrl(m.id)} className="hover:text-royal-700">{m.title}</Link> / <span aria-current="page">Knowledge check</span></nav>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">{m.title} knowledge check</h1>
      <p className="mb-6 mt-2 text-navy-600 dark:text-slate-300">Choose one answer for each question. Explanations appear after you submit.</p>
      <Quiz key={m.id} moduleId={m.id} title={m.title} />
    </div>
  );
}
