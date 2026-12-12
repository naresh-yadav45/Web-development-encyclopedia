import { Link } from 'react-router-dom';
import { BookmarkX, Trash2 } from 'lucide-react';
import { getTopic, topicUrl } from '../data/content';
import { useApp } from '../context/AppContext';

export default function Bookmarks() {
  const { bookmarks, toggleBookmark } = useApp();
  const items = bookmarks
    .map((k) => { const [m, t] = k.split('/'); return { key: k, found: getTopic(m, t) }; })
    .filter((i): i is { key: string; found: NonNullable<ReturnType<typeof getTopic>> } => Boolean(i.found));

  return (
    <div className="container-page py-12">
      <h1 className="text-3xl font-bold tracking-tight">Bookmarked Topics</h1>
      {items.length === 0 ? (
        <div className="card mt-8 flex flex-col items-center gap-3 p-12 text-center">
          <BookmarkX className="h-10 w-10 text-navy-500" aria-hidden="true" />
          <p className="font-semibold">No bookmarks yet</p>
          <p className="max-w-sm text-sm text-navy-600 dark:text-slate-400">Open any lesson and choose Bookmark to save it here for quick access.</p>
          <Link to="/explore" className="btn-primary mt-2">Explore topics</Link>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ key, found }) => (
            <li key={key} className="card flex items-start justify-between gap-3 p-4">
              <Link to={topicUrl(found.module.id, found.topic.id)} className="block">
                <p className="font-semibold hover:text-royal-700">{found.topic.title}</p>
                <p className="text-sm text-navy-500 dark:text-slate-400">{found.module.title} · {found.topic.level}</p>
              </Link>
              <button type="button" onClick={() => toggleBookmark(key)} aria-label={'Remove bookmark: ' + found.topic.title} className="rounded-lg p-2 text-navy-500 hover:bg-mist hover:text-red-600 dark:hover:bg-slate-800"><Trash2 className="h-4 w-4" /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
