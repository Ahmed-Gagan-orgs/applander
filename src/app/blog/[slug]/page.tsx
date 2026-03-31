import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { BlogTOC } from '@/components/ui/BlogTOC';
import { BlogScrollProgress } from '@/components/ui/BlogScrollProgress';
import { getPostBySlug, getAllPostSlugs } from '@/lib/blog';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <>
      <BlogScrollProgress />
      <div className="pt-28 pb-20">
        <Container className="max-w-5xl">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text)]"
          >
            <ArrowLeft size={16} />
            Back to Blog
          </Link>

          <div className="flex gap-12">
            {/* Main content */}
            <div className="min-w-0 flex-1">
              <h1 className="mb-2 text-4xl font-bold tracking-tight text-[var(--color-text)]">
                {post.title}
              </h1>
              {post.date && (
                <time className="mb-10 block text-sm text-[var(--color-text-secondary)]">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </time>
              )}

              <article
                className="prose prose-neutral dark:prose-invert max-w-none prose-headings:text-[var(--color-text)] prose-headings:scroll-mt-20 prose-p:text-[var(--color-text-secondary)] prose-a:text-[var(--color-primary)] prose-li:text-[var(--color-text-secondary)] prose-strong:text-[var(--color-text)]"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>

            {/* TOC sidebar */}
            {post.toc.length > 0 && (
              <aside className="hidden w-56 flex-shrink-0 lg:block">
                <BlogTOC items={post.toc} />
              </aside>
            )}
          </div>
        </Container>
      </div>
    </>
  );
}
