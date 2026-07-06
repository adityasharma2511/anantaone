import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StarRating({ rating, size = 'md', className }) {
  const iconClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-5 w-5';

  return (
    <div className={cn('flex items-center gap-0.5', className)} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => {
        const filled = index + 1 <= Math.floor(rating);
        const partial = !filled && index < rating;

        return (
          <Star
            key={index}
            className={cn(
              iconClass,
              filled || partial ? 'fill-amber-400 text-amber-400' : 'fill-transparent text-light-border',
            )}
            strokeWidth={1.75}
          />
        );
      })}
    </div>
  );
}
