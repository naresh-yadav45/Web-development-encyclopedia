import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CornerDownLeft, FileText, Layers, SearchX, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { searchContent, suggestions, type SearchResult } from '../../utils/search';

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results: SearchResult[] = useMemo(() => (query.trim() ? searchContent(query) : suggestions), [query]);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setActive(0);
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [searchOpen]);

  useEffect(() => setActive(0), [query]);

  if (!searchOpen) return null;

  const go = (r: SearchResult | undefined) => {
    if (!r) return;
    setSearchOpen(false);
    navigate(r.to);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') setSearchOpen(false);
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); go(results[active]); }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Search topics" onKeyDown={onKeyDown}>
      <div className="absolute inset-0 bg-navy/50" onClick={() => setSearchOpen(false)} />
      <div className="card relative w-full max-w-xl overflow-hidden shadow-xl">
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 dark:border-slate-700">
          <Search className="h-5 w-5 text-navy-500" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, e.g. closures, flexbox, JWT"
            aria-label="Search"
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? 'search-opt-' + active : undefined}
            className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-slate-400"
          />
          <kbd className="rounded border border-slate-300 px-1.5 text-xs text-navy-500 dark:border-slate-600">Esc</kbd>
        </div>
        <div className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
              <SearchX className="h-8 w-8 text-navy-500" aria-hidden="true" />
              <p className="font-semibold">No results for "{query}"</p>
              <p className="text-sm text-navy-500 dark:text-slate-400">Try a shorter keyword, such as a technology name or concept.</p>
            </div>
          ) : (
            <>
              {!query.trim() && <p className="px-3 py-1 text-xs font-semibold text-navy-500 dark:text-slate-400">Suggestions</p>}
              <ul id="search-results" role="listbox">
                {results.map((r, i) => (
                  <li key={r.to + i} id={'search-opt-' + i} role="option" aria-selected={i === active}>
                    <button type="button" onMouseEnter={() => setActive(i)} onClick={() => go(r)} className={'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left ' + (i === active ? 'bg-royal-50 dark:bg-royal-900/40' : '')}>
                      {r.kind === 'module' ? <Layers className="h-4 w-4 shrink-0 text-royal-600" aria-hidden="true" /> : <FileText className="h-4 w-4 shrink-0 text-royal-600" aria-hidden="true" />}
                      <span className="flex-1"><span className="block text-sm font-medium">{r.title}</span><span className="block text-xs text-navy-500 dark:text-slate-400">{r.subtitle}</span></span>
                      {i === active && <CornerDownLeft className="h-4 w-4 text-navy-500" aria-hidden="true" />}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
