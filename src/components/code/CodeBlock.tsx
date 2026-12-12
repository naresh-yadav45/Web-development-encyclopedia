import { useEffect, useRef, useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Check, Copy, Play, Terminal } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const LANG_MAP: Record<string, string> = {
  node: 'javascript', mongodb: 'javascript', js: 'javascript', ts: 'typescript', text: 'text', http: 'http', yaml: 'yaml',
};
const LABELS: Record<string, string> = {
  javascript: 'JavaScript', node: 'Node.js', mongodb: 'MongoDB', js: 'JavaScript', ts: 'TypeScript', typescript: 'TypeScript',
  tsx: 'TSX', html: 'HTML', css: 'CSS', bash: 'Terminal', sql: 'SQL', json: 'JSON', text: 'Text', http: 'HTTP', yaml: 'YAML',
};

const RUNNER_HEAD = `<script>
(function(){
  function f(v,top){
    if(typeof v==='string') return top?v:"'"+v+"'";
    if(Array.isArray(v)) return v.length?'[ '+v.map(function(x){return f(x)}).join(', ')+' ]':'[]';
    if(v&&typeof v==='object'){var k=Object.keys(v);return k.length?'{ '+k.map(function(x){return x+': '+f(v[x])}).join(', ')+' }':'{}'}
    return String(v);
  }
  function send(t){parent.postMessage({type:'wde-log',text:t},'*')}
  ['log','info','warn','error'].forEach(function(n){
    console[n]=function(){send((n==='error'||n==='warn'?n.toUpperCase()+': ':'')+Array.prototype.map.call(arguments,function(a){return f(a,true)}).join(' '))};
  });
  console.time=function(){};console.timeEnd=function(l){send(l+': (timing)')};
  window.addEventListener('error',function(e){send('Error: '+e.message)});
  window.addEventListener('unhandledrejection',function(e){send('Unhandled rejection: '+(e.reason&&e.reason.message||e.reason))});
})();
<\/script>`;

export function buildRunnerDoc(code: string): string {
  return '<!doctype html><html><body>' + RUNNER_HEAD + '<script>' + code.replace(/<\/script/gi, '<\\/script') + '<\/script></body></html>';
}

interface Props { code: string; lang: string; title?: string }

export default function CodeBlock({ code, lang, title }: Props) {
  const { theme } = useApp();
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<string[] | null>(null);
  const [runId, setRunId] = useState(0);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const runnable = lang === 'javascript';

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (!frameRef.current || e.source !== frameRef.current.contentWindow) return;
      if (e.data && e.data.type === 'wde-log') setLogs((l) => [...(l ?? []), String(e.data.text)]);
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const run = () => {
    setLogs([]);
    setRunId((n) => n + 1);
  };

  return (
    <figure className="my-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
      <figcaption className="flex items-center justify-between gap-2 border-b border-slate-200 bg-mist px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800">
        <span className="font-semibold text-navy-600 dark:text-slate-300">{title ? title + ' · ' : ''}{LABELS[lang] ?? lang}</span>
        <span className="flex items-center gap-1">
          {runnable && (
            <button type="button" onClick={run} className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium text-royal-700 hover:bg-royal-50 dark:text-royal-300 dark:hover:bg-slate-700" aria-label="Run this code in a sandbox">
              <Play className="h-3.5 w-3.5" aria-hidden="true" /> Run
            </button>
          )}
          <button type="button" onClick={copy} className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium text-navy-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-700" aria-label="Copy code to clipboard">
            {copied ? <Check className="h-3.5 w-3.5 text-green-600" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
            <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </span>
      </figcaption>
      <div className="overflow-x-auto text-[13px]">
        <SyntaxHighlighter
          language={LANG_MAP[lang] ?? lang}
          style={theme === 'dark' ? oneDark : oneLight}
          customStyle={{ margin: 0, padding: '14px 16px', background: theme === 'dark' ? '#0f172a' : '#fafbff', fontSize: '13px', lineHeight: 1.65 }}
          codeTagProps={{ style: { fontFamily: 'JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' } }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
      {runnable && logs !== null && (
        <div className="border-t border-slate-200 bg-slate-950 px-4 py-3 font-mono text-xs text-slate-100 dark:border-slate-700" role="log" aria-label="Console output">
          <div className="mb-1 flex items-center gap-1 text-slate-400"><Terminal className="h-3.5 w-3.5" aria-hidden="true" /> Console</div>
          {logs.length === 0 ? <span className="text-slate-500">(no output)</span> : logs.map((l, i) => <pre key={i} className="whitespace-pre-wrap">{l}</pre>)}
          <iframe key={runId} ref={frameRef} title="Code runner" sandbox="allow-scripts" srcDoc={buildRunnerDoc(code)} className="hidden" />
        </div>
      )}
    </figure>
  );
}
