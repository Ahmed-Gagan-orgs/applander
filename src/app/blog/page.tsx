import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { getAllPosts } from '@/lib/blog';
import { getConfig } from '@/lib/config';

const cfg = getConfig();

export default function BlogPage() {
  if (!cfg.blog.enabled) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center pt-16">
        <p className="text-[var(--color-text-secondary)]">Blog is not enabled.</p>
      </div>
    );
  }

  const posts = getAllPosts();

  return (
    <div className="pt-28 pb-20">
      <Container className="max-w-3xl">
        <h1 className="mb-2 text-4xl font-bold tracking-tight text-[var(--color-text)]">Blog</h1>
        <p className="mb-10 text-[var(--color-text-secondary)]">
          Updates, tips, and news from the {cfg.app.name} team.
        </p>

        {posts.length === 0 ? (
          <p className="text-[var(--color-text-secondary)]">No posts yet. Check back soon!</p>
        ) : (
          <div className="flex flex-col gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-all duration-200 hover:border-[var(--color-primary)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {post.excerpt}
                    </p>
                  </div>
                  <time className="flex-shrink-0 text-xs text-[var(--color-text-secondary)]">
                    {post.date &&
                      new Date(post.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                  </time>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
