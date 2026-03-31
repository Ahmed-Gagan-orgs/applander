import { StarRating } from './StarRating';

interface ReviewCardProps {
  author: string;
  rating: number;
  text: string;
  date?: string;
}

export function ReviewCard({ author, rating, text, date }: ReviewCardProps) {
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
      <StarRating rating={rating} size={16} className="mb-3" />
      <p className="mb-4 text-sm leading-relaxed text-[var(--color-text)]">&ldquo;{text}&rdquo;</p>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[var(--color-text)]">{author}</span>
        {date && (
          <span className="text-xs text-[var(--color-text-secondary)]">
            {new Date(date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
        )}
      </div>
    </div>
  );
}
