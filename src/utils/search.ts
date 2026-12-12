import { flatTopics, modules, moduleUrl, topicUrl } from '../data/content';

export interface SearchResult { kind: 'module' | 'topic'; title: string; subtitle: string; to: string }

const topicIndex = flatTopics.map((f) => ({
  f,
  title: f.topic.title.toLowerCase(),
  body: (f.topic.definition + ' ' + f.topic.explanation.join(' ')).toLowerCase(),
  mod: f.module.title.toLowerCase(),
}));

export function searchContent(query: string, limit = 8): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const words = q.split(/\s+/);
  const scored: { score: number; result: SearchResult }[] = [];

  for (const m of modules) {
    const t = m.title.toLowerCase();
    if (t.includes(q)) {
      scored.push({ score: t.startsWith(q) ? 12 : 8, result: { kind: 'module', title: m.title + ' (module)', subtitle: m.topics.length + ' lessons', to: moduleUrl(m.id) } });
    }
  }
  for (const { f, title, body, mod } of topicIndex) {
    let score = 0;
    if (title === q) score += 20;
    else if (title.startsWith(q)) score += 10;
    else if (title.includes(q)) score += 7;
    for (const w of words) {
      if (title.includes(w)) score += 2;
      if (mod.includes(w)) score += 1;
      if (body.includes(w)) score += 1;
    }
    if (words.every((w) => title.includes(w) || body.includes(w) || mod.includes(w)) && score > 0) {
      scored.push({ score, result: { kind: 'topic', title: f.topic.title, subtitle: f.module.title, to: topicUrl(f.module.id, f.topic.id) } });
    }
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.result);
}

export const suggestions: SearchResult[] = ['closures', 'flexbox', 'useEffect', 'jwt', 'joins', 'event loop'].flatMap((q) => searchContent(q, 1));
