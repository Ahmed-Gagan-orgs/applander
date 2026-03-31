import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import gfm from 'remark-gfm';
import { getConfig } from './config';

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  toc: TocItem[];
}

function getPostsDirectory(): string {
  const cfg = getConfig();
  return path.join(process.cwd(), cfg.blog.postsDirectory ?? 'content/blog');
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function extractToc(markdown: string): TocItem[] {
  const headingRegex = /^(#{2,4})\s+(.+)$/gm;
  const toc: TocItem[] = [];
  let match;
  while ((match = headingRegex.exec(markdown)) !== null) {
    toc.push({
      id: slugify(match[2]),
      text: match[2],
      level: match[1].length,
    });
  }
  return toc;
}

function addHeadingIds(htmlContent: string): string {
  return htmlContent.replace(
    /<(h[2-4])>(.*?)<\/h[2-4]>/g,
    (_, tag, text) => {
      const plainText = text.replace(/<[^>]+>/g, '');
      const id = slugify(plainText);
      return `<${tag} id="${id}">${text}</${tag}>`;
    }
  );
}

export function getAllPosts(): BlogPost[] {
  const dir = getPostsDirectory();

  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, '');
    const filePath = path.join(dir, file);
    const raw = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(raw);

    return {
      slug,
      title: (data.title as string) ?? slug,
      date: (data.date as string) ?? '',
      excerpt: (data.excerpt as string) ?? content.slice(0, 160).trim() + '...',
      content: '',
      toc: [],
    };
  });

  return posts.sort((a, b) => (a.date > b.date ? -1 : 1));
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const dir = getPostsDirectory();
  const filePath = path.join(dir, `${slug}.md`);

  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(raw);

  const toc = extractToc(content);
  const processed = await remark().use(gfm).use(html).process(content);
  const htmlContent = addHeadingIds(processed.toString());

  return {
    slug,
    title: (data.title as string) ?? slug,
    date: (data.date as string) ?? '',
    excerpt: (data.excerpt as string) ?? content.slice(0, 160).trim() + '...',
    content: htmlContent,
    toc,
  };
}

export function getAllPostSlugs(): string[] {
  const dir = getPostsDirectory();
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, ''));
}
