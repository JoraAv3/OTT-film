import { cn } from '@/shared/lib/utils';

interface GenreBadgeProps {
  genre: string;
  className?: string;
}

export const GenreBadge = ({ genre, className }: GenreBadgeProps) => {
  return (
    <span className={cn(
      "text-xs font-medium text-gray-400",
      className
    )}>
      {genre}
    </span>
  );
};
