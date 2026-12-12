import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, CheckCircle2, Circle, ClipboardCheck, Clock } from 'lucide-react';
import { getTopic, moduleUrl, neighbors, relatedTopics, topicKey, topicUrl } from '../data/content';
import { useApp } from '../context/AppContext';
import CodeBlock from '../components/code/CodeBlock';
import Preview from '../components/code/Preview';
import Demo from '../components/common/Demos';
import NotFound from './NotFound';

export default function TopicPage() {
  const { moduleId, topicId } = useParams();
  const found = getTopic(moduleId, topicId);
  const { isCompleted, toggleCompleted, isBookmarked, toggleBookmark } = useApp();
  const articleRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('introduction');

  useEffect(() => {
    const onScroll = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const pct = total <= 0 ? 100 : Math.min(100, Math.max(0, (-rect.top / total) * 100));
      setProgress(pct);
      const sections = Array.from(el.querySelectorAll<HTMLElement>('section[id]'));
      let current = sections[0]?.id ?? 'introduction';
      for (const s of sections) if (s.getBoundingClientRect().top < 140) current = s.id;
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [moduleId, topicId]);

  if (!found) return <NotFound />;
  const { topic: t, module: m } = found;
  const key = topicKey(m.id, t.id);
  const done = isCompleted(key);
  const marked = isBookmarked(key);
  const { prev, next } = neighbors(m.id, t.id);
  const related = relatedTopics(m.id, t.id);
  const isLastInModule = m.topics[m.topics.length - 1].id === t.id;
  const previewHtml = t.previewHtml ? t.previewHtml : t.example.lang === 'html' && !t.noPreview ? t.example.code : null;
  const previewCss = t.previewHtml && t.example.lang === 'css' ? t.example.code : undefined;

  const toc = [
    { id: 'introduction', label: 'Introduction' },
    { id: 'explanation', label: 'Detailed explanation' },
    { id: 'syntax', label: 'Syntax' },
    { id: 'example', label: 'Code example' },
    ...(t.demo ? [{ id: 'demo', label: 'Interactive demo' }] : []),
    { id: 'output', label: 'Expected output' },
    { id: 'mistakes', label: 'Common mistakes' },
    { id: 'practices', label: 'Best practices' },
    { id: 'takeaways', label: 'Key takeaways' },
  ];
  const h2 = 'h2 mb-3 scroll-mt-24';

  return (
    <div className="flex">
      <div className="fixed left-0 right-0 top-16 z-30 h-0.5 bg-transparent" aria-hidden="true"><div className="h-full bg-royal-600 transition-[width]" style={{ width: progress + '%' }} /></div>
      <article ref={articleRef} className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-navy-500 dark:text-slate-400">
            <Link to="/explore" className="hover:text-royal-700">Topics</Link> / <Link to={moduleUrl(m.id)} className="hover:text-royal-700">{m.title}</Link>{t.group ? ' / ' + t.group : ''} / <span aria-current="page">{t.title}</span>
          </nav>
          <div className="mt-4 flex items-start justify-between gap-4">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t.title}</h1>
            <button type="button" onClick={() => toggleBookmark(key)} aria-pressed={marked} aria-label={marked ? 'Remove bookmark' : 'Bookmark this topic'} className="btn-outline !px-3 shrink-0">
              {marked ? <BookmarkCheck className="h-4 w-4 text-royal-600" aria-hidden="true" /> : <Bookmark className="h-4 w-4" aria-hidden="true" />}
              <span className="hidden sm:inline">{marked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
            <span className="chip">{t.level}</span>
            <span className="inline-flex items-center gap-1 text-navy-500 dark:text-slate-400"><Clock className="h-4 w-4" aria-hidden="true" /> {t.readingMinutes} min read</span>
            {done && <span className="inline-flex items-center gap-1 text-green-600"><CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Completed</span>}
          </div>

          <section id="introduction" className="mt-8">
            <h2 className={h2}>Introduction</h2>
            <p className="rounded-xl border-l-4 border-royal-600 bg-royal-50 p-4 text-[15.5px] leading-7 text-navy dark:bg-royal-900/30 dark:text-slate-100"><strong>Definition. </strong>{t.definition}</p>
          </section>

          <section id="explanation" className="mt-8">
            <h2 className={h2}>Detailed explanation</h2>
            <div className="space-y-4">{t.explanation.map((p, i) => <p key={i} className="prose-text">{p}</p>)}</div>
          </section>

          <section id="syntax" className="mt-8">
            <h2 className={h2}>Syntax</h2>
            <CodeBlock code={t.syntax.code} lang={t.syntax.lang} />
          </section>

          <section id="example" className="mt-8">
            <h2 className={h2}>Code example</h2>
            <CodeBlock code={t.example.code} lang={t.example.lang} title="Example" />
            {previewHtml && <Preview html={previewHtml} css={previewCss} />}
          </section>

          {t.demo && (
            <section id="demo" className="mt-8">
              <h2 className={h2}>Interactive demonstration</h2>
              <Demo kind={t.demo} />
            </section>
          )}

          <section id="output" className="mt-8">
            <h2 className={h2}>Expected output</h2>
            <pre className="whitespace-pre-wrap rounded-xl border border-slate-200 bg-mist p-4 font-mono text-[13px] leading-6 dark:border-slate-700 dark:bg-slate-900">{t.output}</pre>
          </section>

          <section id="mistakes" className="mt-8">
            <h2 className={h2}>Common mistakes</h2>
            <ul className="list-disc space-y-2 pl-5 text-[15.5px] leading-7 text-navy-700 dark:text-slate-300">{t.mistakes.map((x, i) => <li key={i}>{x}</li>)}</ul>
          </section>

          <section id="practices" className="mt-8">
            <h2 className={h2}>Best practices</h2>
            <ul className="list-disc space-y-2 pl-5 text-[15.5px] leading-7 text-navy-700 dark:text-slate-300">{t.practices.map((x, i) => <li key={i}>{x}</li>)}</ul>
          </section>

          <section id="takeaways" className="mt-8">
            <h2 className={h2}>Key takeaways</h2>
            <ul className="card space-y-2 border-royal-200 bg-royal-50 p-5 text-[15.5px] dark:border-royal-800 dark:bg-royal-900/20">
              {t.takeaways.map((x, i) => <li key={i} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-royal-600" aria-hidden="true" />{x}</li>)}
            </ul>
          </section>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => toggleCompleted(key)} aria-pressed={done} className={done ? 'btn border border-green-600 bg-green-50 text-green-700 hover:bg-green-100 dark:bg-green-900/20 dark:text-green-300' : 'btn-primary'}>
              {done ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : <Circle className="h-4 w-4" aria-hidden="true" />}
              {done ? 'Completed (click to undo)' : 'Mark as Completed'}
            </button>
            {isLastInModule && <Link to={`/quiz/${m.id}`} className="btn-outline"><ClipboardCheck className="h-4 w-4" aria-hidden="true" /> Take the {m.title} knowledge check</Link>}
          </div>

          <nav aria-label="Previous and next topic" className="mt-8 grid gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800">
            {prev ? (
              <Link to={topicUrl(prev.module.id, prev.topic.id)} className="card-hover flex flex-col p-4"><span className="flex items-center gap-1 text-xs text-navy-500 dark:text-slate-400"><ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous</span><span className="mt-1 font-semibold">{prev.topic.title}</span><span className="text-xs text-navy-500 dark:text-slate-400">{prev.module.title}</span></Link>
            ) : <span />}
            {next ? (
              <Link to={topicUrl(next.module.id, next.topic.id)} className="card-hover flex flex-col items-end p-4 text-right"><span className="flex items-center gap-1 text-xs text-navy-500 dark:text-slate-400">Next <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span><span className="mt-1 font-semibold">{next.topic.title}</span><span className="text-xs text-navy-500 dark:text-slate-400">{next.module.title}</span></Link>
            ) : <span />}
          </nav>
        </div>
      </article>

      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-l border-slate-200 px-5 py-8 xl:block dark:border-slate-800" aria-label="On this page">
        <p className="text-sm font-semibold">On this page</p>
        <ul className="mt-3 space-y-1 border-l border-slate-200 text-sm dark:border-slate-700">
          {toc.map((s) => (
            <li key={s.id}>
              <a href={'#' + s.id} onClick={(e) => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }); }} aria-current={activeSection === s.id ? 'true' : undefined} className={'-ml-px block border-l-2 py-1 pl-3 ' + (activeSection === s.id ? 'border-royal-600 font-semibold text-royal-700 dark:text-royal-300' : 'border-transparent text-navy-600 hover:text-royal-700 dark:text-slate-400')}>{s.label}</a>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <div className="mb-1 flex justify-between text-xs text-navy-500 dark:text-slate-400"><span>Reading progress</span><span>{Math.round(progress)}%</span></div>
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" role="progressbar" aria-label="Reading progress" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}><div className="h-full bg-royal-600" style={{ width: progress + '%' }} /></div>
        </div>
        {related.length > 0 && (
          <div className="mt-8">
            <p className="text-sm font-semibold">Related concepts</p>
            <ul className="mt-2 space-y-1.5 text-sm">
              {related.map((r) => <li key={r.topic.id}><Link to={topicUrl(r.module.id, r.topic.id)} className="text-navy-600 hover:text-royal-700 dark:text-slate-400 dark:hover:text-royal-300">{r.topic.title}</Link></li>)}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
}
