import { ExternalLink } from 'lucide-react';
import { resources } from '../data/resources';

export default function Resources() {
  const cats = Array.from(new Set(resources.map((r) => r.category)));
  return (
    <div className="container-page py-12">
      <h1 className="text-3xl font-bold tracking-tight">Resources</h1>
      <p className="mt-2 max-w-2xl text-navy-600 dark:text-slate-300">Trusted official documentation and references to use alongside the lessons. Links open in a new tab.</p>
      {cats.map((c) => (
        <section key={c} className="mt-10">
          <h2 className="mb-4 text-xl font-bold">{c}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resources.filter((r) => r.category === c).map((r) => (
              <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="card-hover p-5">
                <div className="flex items-center justify-between"><h3 className="font-semibold">{r.title}</h3><ExternalLink className="h-4 w-4 text-royal-600" aria-label="Opens in a new tab" /></div>
                <p className="mt-1 text-sm text-navy-600 dark:text-slate-400">{r.description}</p>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
