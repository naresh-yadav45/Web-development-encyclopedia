import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';
import SearchModal from '../search/SearchModal';
import { mainLinks, toolLinks } from './navLinks';

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const [drawer, setDrawer] = useState(false);
  const docs = pathname.startsWith('/learn') || pathname.startsWith('/quiz');

  useEffect(() => {
    setDrawer(false);
    if (!hash) window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawer(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const drawerLink = ({ isActive }: { isActive: boolean }) =>
    'block rounded-lg px-3 py-2 text-sm font-medium ' + (isActive ? 'bg-royal-50 text-royal-700 dark:bg-royal-900/40 dark:text-royal-200' : 'text-navy-700 hover:bg-mist dark:text-slate-300 dark:hover:bg-slate-800');

  return (
    <div className="flex min-h-screen flex-col">
      <Header onMenu={() => setDrawer(true)} />
      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div className="absolute inset-0 bg-navy/50" onClick={() => setDrawer(false)} />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm overflow-y-auto bg-white shadow-xl dark:bg-slate-950">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <Link to="/" className="font-bold">Web Development Encyclopedia</Link>
              <button type="button" onClick={() => setDrawer(false)} aria-label="Close navigation menu" className="rounded-lg p-2 hover:bg-mist dark:hover:bg-slate-800"><X className="h-5 w-5" /></button>
            </div>
            <nav aria-label="Main mobile" className="space-y-0.5 p-3">
              {[...mainLinks, ...toolLinks].map((l) => <NavLink key={l.to} to={l.to} end={l.end} className={drawerLink}>{l.label}</NavLink>)}
            </nav>
            <div className="border-t border-slate-200 dark:border-slate-800"><Sidebar onNavigate={() => setDrawer(false)} /></div>
          </div>
        </div>
      )}
      {docs ? (
        <div className="mx-auto flex w-full max-w-[1500px] flex-1">
          <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-72 shrink-0 overflow-y-auto border-r border-slate-200 dark:border-slate-800 lg:block">
            <Sidebar />
          </aside>
          <main id="main" className="min-w-0 flex-1">{children}</main>
        </div>
      ) : (
        <main id="main" className="flex-1">{children}</main>
      )}
      <Footer />
      <SearchModal />
    </div>
  );
}
