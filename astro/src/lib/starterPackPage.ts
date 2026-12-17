import fs from 'node:fs';
import matter from 'gray-matter';
import { marked } from 'marked';

const packPath = new URL('../../../content/starter-pack.md', import.meta.url);

marked.setOptions({ gfm: true, breaks: false });

export function getStarterPackPage() {
  const raw = fs.readFileSync(packPath, 'utf8');
  const { data, content } = matter(raw);
  const html = marked.parse(content) as string;
  return {
    title: (data.title as string) || 'Bioinformatics starter pack',
    description: (data.description as string) || '',
    html,
  };
}