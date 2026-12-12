import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function Footer() {
  const col = 'space-y-2 text-sm text-navy-600 dark:text-slate-400';
  const a = 'hover:text-royal-700 dark:hover:text-royal-300';
  return (
    <footer className="border-t border-slate-200 bg-mist dark:border-slate-800 dark:bg-slate-900/60">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 font-bold"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-royal-600 text-white"><BookOpen className="h-4 w-4" aria-hidden="true" /></span>Web Development Encyclopedia</Link>
          <p className="mt-3 text-sm text-navy-600 dark:text-slate-400">An open learning platform for modern web development.</p>
        </div>
        <ul className={col}><li className="font-semibold text-navy dark:text-white">About</li><li><Link className={a} to="/">Home</Link></li><li><Link className={a} to="/dashboard">Progress dashboard</Link></li><li><Link className={a} to="/bookmarks">Bookmarks</Link></li></ul>
        <ul className={col}><li className="font-semibold text-navy dark:text-white">Learn</li><li><Link className={a} to="/explore">Explore Topics</Link></li><li><Link className={a} to="/paths">Learning Paths</Link></li><li><Link className={a} to="/roadmap">Roadmap</Link></li><li><Link className={a} to="/playground">Playground</Link></li></ul>
        <ul className={col}><li className="font-semibold text-navy dark:text-white">Resources</li><li><Link className={a} to="/resources">Documentation links</Link></li><li><a className={a} href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a></li></ul>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-xs text-navy-500 dark:border-slate-800 dark:text-slate-500">&copy; {new Date().getFullYear()} Web Development Encyclopedia. Educational content for learning purposes.</div>
    </footer>
  );
}
