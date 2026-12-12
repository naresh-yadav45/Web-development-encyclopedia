import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Check, ChevronDown, ChevronRight } from 'lucide-react';
import { modules, moduleUrl, topicKey, topicUrl } from '../../data/content';
import { useApp } from '../../context/AppContext';
import Icon from '../common/Icon';

export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation();
  const { isCompleted } = useApp();
  const parts = pathname.split('/').filter(Boolean);
  const activeModule = parts[0] === 'learn' || parts[0] === 'quiz' ? parts[1] : undefined;
  const activeTopic = parts[0] === 'learn' ? parts[2] : undefined;
  const [open, setOpen] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (activeModule) setOpen((o) => ({ ...o, [activeModule]: true }));
  }, [activeModule]);

  return (
    <nav aria-label="Documentation" className="px-3 py-4">
      <p className="mb-2 px-2 text-sm font-semibold text-navy dark:text-white">Technologies</p>
      <ul className="space-y-0.5">
        {modules.map((m) => {
          const isOpen = !!open[m.id];
          const done = m.topics.filter((t) => isCompleted(topicKey(m.id, t.id))).length;
          return (
            <li key={m.id}>
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => setOpen((o) => ({ ...o, [m.id]: !isOpen }))}
                  aria-expanded={isOpen}
                  aria-controls={'sec-' + m.id}
                  className={'flex flex-1 items-center gap-2 rounded-lg px-2 py-2 text-left text-sm font-medium hover:bg-mist dark:hover:bg-slate-800 ' + (activeModule === m.id ? 'text-royal-700 dark:text-royal-300' : 'text-navy-700 dark:text-slate-300')}
                >
                  {isOpen ? <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" /> : <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
                  <Icon name={m.icon} className="h-4 w-4 shrink-0" />
                  <span className="flex-1 truncate">{m.title}</span>
                  <span className="text-xs text-navy-500 dark:text-slate-500">{done}/{m.topics.length}</span>
                </button>
              </div>
              {isOpen && (
                <ul id={'sec-' + m.id} className="ml-5 mt-0.5 space-y-0.5 border-l border-slate-200 pl-2 dark:border-slate-700">
                  <li>
                    <Link to={moduleUrl(m.id)} onClick={onNavigate} className="block rounded-md px-2 py-1.5 text-[13px] text-navy-500 hover:text-royal-700 dark:text-slate-400 dark:hover:text-royal-300">Overview and knowledge check</Link>
                  </li>
                  {m.topics.map((t, i) => {
                    const showGroup = t.group && (i === 0 || m.topics[i - 1].group !== t.group);
                    const active = activeModule === m.id && activeTopic === t.id;
                    return (
                      <li key={t.id}>
                        {showGroup && <p className="mt-2 px-2 pb-1 text-xs font-semibold text-navy-500 dark:text-slate-400">{t.group}</p>}
                        <Link
                          to={topicUrl(m.id, t.id)}
                          onClick={onNavigate}
                          aria-current={active ? 'page' : undefined}
                          className={'flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[13px] ' + (active ? 'bg-royal-50 font-semibold text-royal-700 dark:bg-royal-900/40 dark:text-royal-200' : 'text-navy-600 hover:bg-mist dark:text-slate-400 dark:hover:bg-slate-800')}
                        >
                          <span className="flex-1">{t.title}</span>
                          {isCompleted(topicKey(m.id, t.id)) && <Check className="h-3.5 w-3.5 text-green-600" aria-label="Completed" />}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
