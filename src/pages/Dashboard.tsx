import { Link } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import { modules, moduleUrl, totalTopics } from '../data/content';
import { useApp } from '../context/AppContext';
import ProgressBar from '../components/common/ProgressBar';

export default function Dashboard() {
  const { isCompleted, quizScores, resetProgress, completed } = useApp();
  const validDone = modules.reduce((n, m) => n + m.topics.filter((t) => isCompleted(m.id + '/' + t.id)).length, 0);
  const onReset = () => {
    if (window.confirm('Reset all lesson progress and quiz scores? This cannot be undone.')) resetProgress();
  };

  return (
    <div className="container-page py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold tracking-tight">Progress Dashboard</h1>
        <button type="button" className="btn-outline" onClick={onReset} disabled={completed.length === 0 && Object.keys(quizScores).length === 0}><RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset progress</button>
      </div>
      <div className="card mt-6 p-6">
        <div className="mb-2 flex justify-between text-sm font-medium"><span>Overall progress</span><span>{validDone} of {totalTopics} lessons</span></div>
        <ProgressBar value={(validDone / totalTopics) * 100} label="Overall progress" />
      </div>
      <h2 className="mb-4 mt-10 text-xl font-bold">Progress by technology</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {modules.map((m) => {
          const done = m.topics.filter((t) => isCompleted(m.id + '/' + t.id)).length;
          const s = quizScores[m.id];
          return (
            <div key={m.id} className="card p-5">
              <div className="flex items-center justify-between"><Link to={moduleUrl(m.id)} className="font-semibold hover:text-royal-700">{m.title}</Link><span className="text-sm text-navy-500 dark:text-slate-400">{done}/{m.topics.length}</span></div>
              <div className="mt-2"><ProgressBar value={(done / m.topics.length) * 100} label={m.title + ' progress'} /></div>
              <p className="mt-2 text-xs text-navy-500 dark:text-slate-400">Knowledge check: {s ? `best score ${s.score}/${s.total}` : 'not taken yet'}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
