export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\+/g, 'plus')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function readingMinutes(parts: string[]): number {
  const words = parts.join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 90));
}
