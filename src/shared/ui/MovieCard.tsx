import { Link } from 'react-router-dom';
import { Play, Plus } from 'lucide-react';
import { Content } from '@/types';
import { cn } from '@/shared/lib/utils';
import { RatingBadge, AgeBadge } from './RatingBadge';

interface MovieCardProps {
  content: Content;
  className?: string;
  rank?: number;
  progress?: number;
}

export const MovieCard = ({ content, className, rank, progress }: MovieCardProps) => {
  return (
    <div className={cn(
      "group relative flex-none w-[140px] md:w-[180px] transition-all duration-300 transform hover:scale-108 hover:z-20 hover:delay-300",
      rank && "ml-12 md:ml-16",
      className
    )}>
      {rank && (
        <div className="absolute -left-12 md:-left-16 bottom-0 top-0 flex items-center justify-center z-10 pointer-events-none">
          <span className="text-7xl md:text-9xl font-black text-outline text-transparent opacity-50 transition-opacity group-hover:opacity-100">
            {rank}
          </span>
        </div>
      )}

      <Link to={`/${content.type}/${content.id}`}>
        <div className="aspect-[2/3] rounded-lg overflow-hidden bg-gray-200 dark:bg-[#1C1C24] shadow-lg relative">
          <img
            src={content.media.posterUrl}
            alt={content.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:brightness-50"
            loading="lazy"
          />

          {progress !== undefined && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
              <div
                className="h-full bg-accent transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
      </Link>

      {/* Hover Info Overlay */}
      <div className="absolute inset-0 p-3 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-300 pointer-events-none">
        <h3 className="text-white text-sm font-bold truncate">{content.title}</h3>
        <div className="flex items-center gap-2 mt-1">
          <RatingBadge rating={content.rating} size="sm" />
          <span className="text-[10px] text-gray-300 font-medium">{content.year}</span>
          <AgeBadge rating={content.ageRating} />
        </div>

        <div className="flex items-center gap-2 mt-2 pointer-events-auto">
          <Link
            to={`/watch/${content.id}`}
            className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black hover:bg-accent hover:text-white transition-colors"
          >
            <Play size={14} fill="currentColor" />
          </Link>
          <button className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors">
            <Plus size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
