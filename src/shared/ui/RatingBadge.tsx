import React from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

interface RatingBadgeProps {
  rating: number;
  showIcon?: boolean;
  className?: string;
}

export const RatingBadge = ({ rating, showIcon = true, className }: RatingBadgeProps) => {
  return (
    <div className={cn("flex items-center gap-1 font-bold", className)}>
      {showIcon && <Star size={14} className="text-yellow-400 fill-yellow-400" />}
      <span className={cn(
        "text-sm",
        rating >= 8.5 ? "text-green-500" : rating >= 7 ? "text-yellow-400" : "text-gray-400"
      )}>
        {rating.toFixed(1)}
      </span>
    </div>
  );
};
