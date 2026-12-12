import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function NotFound() {
  const { setSearchOpen } = useApp();
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <p className="text-6xl font-extrabold text-royal-600">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 max-w-md text-navy-600 dark:text-slate-300">The page or lesson you are looking for does not exist. Try searching or head back to the topics.</p>
      <div className="mt-6 flex gap-3"><Link to="/explore" className="btn-primary">Explore topics</Link><button type="button" className="btn-outline" onClick={() => setSearchOpen(true)}>Search</button></div>
    </div>
  );
}
