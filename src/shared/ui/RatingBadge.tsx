import { Star } from 'lucide-react';
import { AgeRating } from '@/types';
import { cn } from '@/shared/lib/utils';

interface RatingBadgeProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const RatingBadge = ({ rating, size = 'md', className }: RatingBadgeProps) => {
  const iconSize = size === 'sm' ? 10 : size === 'md' ? 14 : 18;
  const textSize = size === 'sm' ? 'text-[10px]' : size === 'md' ? 'text-sm' : 'text-lg';

  return (
    <div className={cn("flex items-center gap-1 text-yellow-400 font-bold", textSize, className)}>
      <Star size={iconSize} fill="currentColor" />
      <span>{rating.toFixed(1)}</span>
    </div>
  );
};

interface AgeBadgeProps {
  rating: AgeRating;
  className?: string;
}

export const AgeBadge = ({ rating, className }: AgeBadgeProps) => {
  return (
    <span className={cn(
      "px-1.5 py-0.5 border border-gray-500 rounded text-[10px] text-gray-300 uppercase font-bold",
      className
    )}>
      {rating}
    </span>
  );
};
