import { Link } from 'react-router-dom';
import { Play, Plus, Check } from 'lucide-react';
import { Content } from '@/types';
import { cn } from '@/shared/lib/utils';
import { RatingBadge } from './RatingBadge';
import { Badge } from './Badge';
import { useFavoritesStore } from '@/hooks/useFavoritesStore';

interface MovieCardProps {
  content: Content;
  progress?: number;
  rank?: number;
  className?: string;
}

export const MovieCard = ({ content, progress, rank, className }: MovieCardProps) => {
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const favorited = isFavorite(content.id);

  return (
    <div className={cn("group relative flex-none w-[140px] md:w-[180px] transition-all duration-300 transform hover:scale-110 hover:z-20", className)}>
      {rank !== undefined && (
        <div className="absolute -left-4 md:-left-8 bottom-0 z-10 select-none pointer-events-none">
          <span className="text-7xl md:text-9xl font-black text-white/20 stroke-text outline-text">
            {rank}
          </span>
        </div>
      )}

      <Link to={`/${content.type}/${content.id}`}>
        <div className={cn(
          "aspect-[2/3] rounded-lg overflow-hidden bg-gray-200 dark:bg-[#1C1C24] shadow-lg relative",
          rank !== undefined && "ml-8 md:ml-12"
        )}>
          <img
            src={content.media.posterUrl}
            alt={content.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:brightness-50"
            loading="lazy"
          />

          {progress !== undefined && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
              <div
                className="h-full bg-accent transition-all duration-1000"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
      </Link>

      {/* Hover Info Overlay */}
      <div className={cn(
        "absolute inset-0 p-3 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none",
        rank !== undefined && "ml-8 md:ml-12"
      )}>
        <h3 className="text-white text-sm font-bold truncate mb-1">{content.title}</h3>
        <div className="flex items-center gap-2 mb-3">
          <RatingBadge rating={content.rating} className="scale-75 origin-left" />
          <span className="text-[10px] text-gray-300">{content.year}</span>
          <Badge variant="outline" size="xs">{content.ageRating}</Badge>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <Link
            to={`/watch/${content.id}`}
            className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black hover:bg-accent hover:text-white transition-colors"
          >
            <Play size={14} fill="currentColor" />
          </Link>
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(content.id);
            }}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center transition-colors backdrop-blur-md border border-white/20",
              favorited ? "bg-accent text-white" : "bg-white/20 text-white hover:bg-white/40"
            )}
          >
            {favorited ? <Check size={14} /> : <Plus size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
};
