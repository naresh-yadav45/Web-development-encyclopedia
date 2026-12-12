import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, Layers, ListChecks, MousePointerClick, Route as RouteIcon, TerminalSquare, GraduationCap } from 'lucide-react';
import { modules, getModule, topicUrl, moduleUrl, totalTopics, findByTitle } from '../data/content';
import { technologies } from '../data/technologies';
import { learningPaths } from '../data/learningPaths';
import Icon from '../components/common/Icon';

function lessonCount(moduleId: string, group?: string) {
  const m = getModule(moduleId);
  return m ? m.topics.filter((t) => !group || t.group === group).length : 0;
}
function techLink(moduleId: string, group?: string) {
  const m = getModule(moduleId);
  const first = m?.topics.find((t) => !group || t.group === group);
  return m && first ? topicUrl(m.id, first.id) : '/explore';
}

export default function Home() {
  const stats = [
    { label: 'Technology categories', value: modules.length + '+', Icon: Layers },
    { label: 'Learning concepts', value: String(totalTopics), Icon: BookOpenCheck },
    { label: 'Interactive code examples', value: String(totalTopics), Icon: TerminalSquare },
    { label: 'Structured learning paths', value: String(learningPaths.length), Icon: RouteIcon },
  ];
  const features = [
    { title: 'Structured learning', text: 'Every module follows the same lesson format, from definition to key takeaways.', Icon: ListChecks },
    { title: 'Practical code examples', text: 'Copy any snippet, and run JavaScript examples right in the page.', Icon: TerminalSquare },
    { title: 'Concept-based explanations', text: 'Each topic explains the idea first, then the syntax, then the pitfalls.', Icon: BookOpenCheck },
    { title: 'Interactive demonstrations', text: 'Experiment with Flexbox, Grid and React state in live demos.', Icon: MousePointerClick },
    { title: 'Beginner-to-advanced progression', text: 'Lessons are tagged by level and ordered to build on each other.', Icon: Layers },
    { title: 'Interview preparation', text: 'A dedicated path reviews the concepts interviewers ask about most.', Icon: GraduationCap },
  ];

  return (
    <>
      <section className="border-b border-slate-200 dark:border-slate-800">
        <div className="container-page grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-navy dark:text-white sm:text-5xl">Your Complete Guide to Modern Web Development</h1>
            <p className="mt-5 max-w-xl text-lg text-navy-600 dark:text-slate-300">Explore frontend, backend, frameworks, databases, APIs, and modern development tools — all in one interactive learning platform.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={techLink('html')} className="btn-primary px-6 py-3 text-base">Start Learning</Link>
              <a href="#technologies" className="btn-outline px-6 py-3 text-base">Explore Technologies</a>
            </div>
          </div>
          <div className="relative" aria-hidden="true">
            <div className="rounded-2xl border border-slate-200 bg-slate-950 p-1 shadow-xl dark:border-slate-700">
              <div className="flex items-center gap-1.5 px-3 py-2"><span className="h-3 w-3 rounded-full bg-red-400" /><span className="h-3 w-3 rounded-full bg-yellow-400" /><span className="h-3 w-3 rounded-full bg-green-400" /><span className="ml-3 text-xs text-slate-400">App.tsx</span></div>
              <pre className="overflow-x-auto rounded-xl bg-slate-900 p-5 font-mono text-[13px] leading-6 text-slate-200">
<span className="text-sky-300">function</span> <span className="text-yellow-200">Lesson</span>() {'{'}{'\n'}
{'  '}<span className="text-sky-300">const</span> [done, setDone] = <span className="text-yellow-200">useState</span>(<span className="text-orange-300">false</span>);{'\n'}
{'  '}<span className="text-sky-300">return</span> ({'\n'}
{'    '}&lt;<span className="text-emerald-300">button</span> <span className="text-sky-200">onClick</span>={'{'}() =&gt; setDone(!done){'}'}&gt;{'\n'}
{'      '}{'{'}done ? <span className="text-orange-300">"Completed"</span> : <span className="text-orange-300">"Mark complete"</span>{'}'}{'\n'}
{'    '}&lt;/<span className="text-emerald-300">button</span>&gt;{'\n'}
{'  '});{'\n'}
{'}'}
              </pre>
            </div>
            <div className="absolute -bottom-5 -left-3 hidden rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg dark:border-slate-700 dark:bg-slate-900 sm:block">
              <p className="text-xs text-navy-500 dark:text-slate-400">Now learning</p>
              <p className="text-sm font-semibold">React · useState</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-gray py-10" aria-label="Platform statistics">
        <dl className="container-page grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map(({ label, value, Icon: I }) => (
            <div key={label} className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-royal-600 shadow-sm dark:bg-slate-800"><I className="h-5 w-5" aria-hidden="true" /></span>
              <div><dd className="text-2xl font-bold">{value}</dd><dt className="text-sm text-navy-600 dark:text-slate-400">{label}</dt></div>
            </div>
          ))}
        </dl>
      </section>

      <section id="technologies" className="container-page py-16">
        <h2 className="text-3xl font-bold tracking-tight">Explore Technologies</h2>
        <p className="mt-2 max-w-2xl text-navy-600 dark:text-slate-300">Pick a technology and start with its first lesson.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map((t) => (
            <Link key={t.name} to={techLink(t.moduleId, t.group)} className="card-hover group flex flex-col p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-50 text-royal-600 dark:bg-royal-900/40"><Icon name={t.icon} className="h-5 w-5" /></span>
              <h3 className="mt-4 text-lg font-semibold">{t.name}</h3>
              <p className="mt-1 flex-1 text-sm text-navy-600 dark:text-slate-400">{t.description}</p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="chip">{lessonCount(t.moduleId, t.group)} lessons</span>
                <span className="inline-flex items-center gap-1 font-semibold text-royal-700 group-hover:gap-2 dark:text-royal-300">Explore <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-gray py-16">
        <div className="container-page">
          <h2 className="text-3xl font-bold tracking-tight">Learning Paths</h2>
          <p className="mt-2 max-w-2xl text-navy-600 dark:text-slate-300">Follow a guided sequence of modules toward a specific goal.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {learningPaths.map((p) => (
              <article key={p.id} className="card flex flex-col p-5">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-navy-600 dark:text-slate-400">{p.description}</p>
                <ol className="mt-4 flex flex-1 flex-wrap items-start gap-1.5 text-xs">
                  {p.steps.map((s, i) => (
                    <li key={s.moduleId + i} className="flex items-center gap-1.5">
                      <Link to={moduleUrl(s.moduleId)} className="chip hover:bg-royal-100">{getModule(s.moduleId)?.title}</Link>
                      {i < p.steps.length - 1 && <ArrowRight className="h-3 w-3 text-navy-500" aria-hidden="true" />}
                    </li>
                  ))}
                </ol>
                <Link to={`/paths#${p.id}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-royal-700 dark:text-royal-300">View path <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <h2 className="text-3xl font-bold tracking-tight">Why use this platform?</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, text, Icon: I }) => (
            <div key={title} className="flex gap-4">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-50 text-royal-600 dark:bg-royal-900/40"><I className="h-5 w-5" aria-hidden="true" /></span>
              <div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm text-navy-600 dark:text-slate-400">{text}</p></div>
            </div>
          ))}
        </div>
        {findByTitle('javascript', 'Closures') && (
          <div className="card mt-12 flex flex-col items-start justify-between gap-4 bg-royal-600 p-8 text-white sm:flex-row sm:items-center dark:bg-royal-700">
            <div><h3 className="text-xl font-bold">Not sure where to start?</h3><p className="mt-1 text-royal-100">Follow the roadmap from HTML all the way to system design.</p></div>
            <Link to="/roadmap" className="btn bg-white text-royal-700 hover:bg-royal-50">View the roadmap</Link>
          </div>
        )}
      </section>
    </>
  );
}
