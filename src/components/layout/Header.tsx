import { Link, NavLink } from 'react-router-dom';
import { Bookmark, LayoutDashboard, Menu, Moon, Search, SquareTerminal, Sun, BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { mainLinks } from './navLinks';

export default function Header({ onMenu }: { onMenu: () => void }) {
  const { theme, toggleTheme, setSearchOpen } = useApp();
  const link = ({ isActive }: { isActive: boolean }) =>
    'rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ' + (isActive ? 'bg-royal-50 text-royal-700 dark:bg-royal-900/40 dark:text-royal-200' : 'text-navy-600 hover:bg-mist dark:text-slate-300 dark:hover:bg-slate-800');
  const icon = 'inline-flex h-9 w-9 items-center justify-center rounded-lg text-navy-600 hover:bg-mist dark:text-slate-300 dark:hover:bg-slate-800';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-royal-600 focus:px-3 focus:py-2 focus:text-white">Skip to content</a>
      <div className="mx-auto flex h-16 max-w-[1500px] items-center gap-3 px-4 sm:px-6">
        <button type="button" onClick={onMenu} className={icon + ' lg:hidden'} aria-label="Open navigation menu"><Menu className="h-5 w-5" /></button>
        <Link to="/" className="flex items-center gap-2 font-bold text-navy dark:text-white" aria-label="Web Development Encyclopedia home">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-royal-600 text-white"><BookOpen className="h-4 w-4" aria-hidden="true" /></span>
          <span className="hidden text-sm sm:inline">Web Development Encyclopedia</span>
        </Link>
        <nav aria-label="Main" className="ml-4 hidden items-center gap-0.5 lg:flex">
          {mainLinks.map((l) => <NavLink key={l.to} to={l.to} end={l.end} className={link}>{l.label}</NavLink>)}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <button type="button" onClick={() => setSearchOpen(true)} className="flex h-9 items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm text-navy-500 hover:border-royal-500 dark:border-slate-700 dark:text-slate-400" aria-label="Search topics (Ctrl+K)">
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-slate-300 px-1.5 text-[11px] sm:inline dark:border-slate-600">Ctrl K</kbd>
          </button>
          <Link to="/playground" className={icon + ' hidden md:inline-flex'} aria-label="Code playground"><SquareTerminal className="h-5 w-5" /></Link>
          <Link to="/bookmarks" className={icon + ' hidden md:inline-flex'} aria-label="Bookmarks"><Bookmark className="h-5 w-5" /></Link>
          <Link to="/dashboard" className={icon + ' hidden md:inline-flex'} aria-label="Progress dashboard"><LayoutDashboard className="h-5 w-5" /></Link>
          <button type="button" onClick={toggleTheme} className={icon} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
