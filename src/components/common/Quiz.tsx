import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { quizzes } from '../../data/quizzes';
import { useApp } from '../../context/AppContext';

export default function Quiz({ moduleId, title }: { moduleId: string; title: string }) {
  const questions = quizzes[moduleId] ?? [];
  const { saveQuizScore } = useApp();
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const score = answers.reduce<number>((s, a, i) => (a === questions[i].answer ? s + 1 : s), 0);
  const allAnswered = answers.every((a) => a !== null);

  const submit = () => {
    setSubmitted(true);
    saveQuizScore(moduleId, score, questions.length);
  };
  const retry = () => {
    setAnswers(questions.map(() => null));
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (questions.length === 0) return <p>No questions available for this module.</p>;

  return (
    <section aria-label={title + ' knowledge check'}>
      {submitted && (
        <div className="card mb-6 flex items-center justify-between gap-4 border-royal-300 bg-royal-50 p-5 dark:bg-royal-900/30" role="status">
          <div>
            <p className="text-2xl font-bold">{score} / {questions.length}</p>
            <p className="text-sm text-navy-600 dark:text-slate-300">{score === questions.length ? 'Perfect score. Great work!' : score >= questions.length / 2 ? 'Good job. Review the explanations below.' : 'Keep practicing. Read the explanations and try again.'}</p>
          </div>
          <button type="button" className="btn-primary" onClick={retry}><RotateCcw className="h-4 w-4" aria-hidden="true" /> Retry</button>
        </div>
      )}
      <ol className="space-y-5">
        {questions.map((q, qi) => (
          <li key={qi} className="card p-5">
            <fieldset disabled={submitted}>
              <legend className="mb-3 font-semibold">{qi + 1}. {q.prompt}</legend>
              <div className="space-y-2">
                {q.options.map((opt, oi) => {
                  const chosen = answers[qi] === oi;
                  const correct = submitted && oi === q.answer;
                  const wrong = submitted && chosen && oi !== q.answer;
                  return (
                    <label key={oi} className={'flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm transition-colors ' + (correct ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : wrong ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : chosen ? 'border-royal-600 bg-royal-50 dark:bg-royal-900/30' : 'border-slate-200 hover:border-royal-300 dark:border-slate-700')}>
                      <input type="radio" name={'q' + qi} checked={chosen} onChange={() => setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)))} className="accent-royal-600" />
                      <span className="flex-1 font-mono text-[13px]">{opt}</span>
                      {correct && <CheckCircle2 className="h-4 w-4 text-green-600" aria-label="Correct answer" />}
                      {wrong && <XCircle className="h-4 w-4 text-red-600" aria-label="Your answer is incorrect" />}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            {submitted && <p className="mt-3 rounded-lg bg-mist p-3 text-sm text-navy-700 dark:bg-slate-800 dark:text-slate-300"><strong>Explanation: </strong>{q.explanation}</p>}
          </li>
        ))}
      </ol>
      {!submitted && (
        <div className="mt-6 flex items-center gap-3">
          <button type="button" className="btn-primary" onClick={submit} disabled={!allAnswered}>Submit answers</button>
          {!allAnswered && <span className="text-sm text-navy-500 dark:text-slate-400">Answer every question to submit.</span>}
        </div>
      )}
    </section>
  );
}
