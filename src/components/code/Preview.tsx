const BASE = `<style>body{font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#0B1B3A;padding:14px;margin:0;line-height:1.5}</style>`;

export function buildPreviewDoc(html: string, css?: string): string {
  if (/^\s*<!doctype/i.test(html)) return html;
  return '<!doctype html><html><head><meta charset="utf-8">' + BASE + (css ? '<style>' + css + '</style>' : '') + '</head><body>' + html + '</body></html>';
}

export default function Preview({ html, css, label = 'Live output' }: { html: string; css?: string; label?: string }) {
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
      <div className="border-b border-slate-200 bg-mist px-3 py-1.5 text-xs font-semibold text-navy-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">{label}</div>
      <iframe title={label} sandbox="" srcDoc={buildPreviewDoc(html, css)} className="h-44 w-full bg-white" />
    </div>
  );
}
