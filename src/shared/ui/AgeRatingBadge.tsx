import { cn } from '@/shared/lib/utils';
import { AgeRating } from '@/types';

interface AgeRatingBadgeProps {
  rating: AgeRating;
  className?: string;
}

export const AgeRatingBadge = ({ rating, className }: AgeRatingBadgeProps) => {
  return (
    <span
      className={cn(
        "px-1.5 py-0.5 border border-current rounded text-[10px] uppercase font-bold",
        "text-gray-500 dark:text-gray-400",
        className
      )}
    >
      {rating}
    </span>
  );
};
