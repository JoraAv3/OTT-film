import { Link } from 'react-router-dom';
import { Play, Plus, Star, Info } from 'lucide-react';
import { Content } from '@/types';
import { cn } from '@/shared/lib/utils';

interface MovieCardProps {
  content: Content;
  className?: string;
  progress?: number;
}

export const MovieCard = ({ content, className, progress }: MovieCardProps) => {
  return (
    <div className={cn("group relative flex-none w-[140px] md:w-[200px] transition-all duration-300 transform hover:scale-110 hover:z-20", className)}>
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

          {content.isDemo && (
            <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-black/60 backdrop-blur-md rounded text-[8px] font-bold text-white uppercase tracking-widest border border-white/10">
              Demo
            </div>
          )}
        </div>
      </Link>

      {/* Hover Info Overlay - Optimized for desktop */}
      <div className="absolute top-0 left-0 w-full h-full p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent rounded-lg">
        <h3 className="text-white text-sm md:text-base font-bold truncate mb-1">{content.title}</h3>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center text-xs text-yellow-400">
            <Star size={12} fill="currentColor" />
            <span className="ml-1 font-bold">{content.rating}</span>
          </div>
          <span className="text-[10px] md:text-xs text-gray-300">{content.year}</span>
          <span className="text-[10px] md:text-xs px-1.5 py-0.5 border border-gray-500 rounded text-gray-300 font-bold">
            {content.ageRating}
          </span>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <Link
            to={`/watch/${content.id}`}
            className="flex-grow flex items-center justify-center gap-2 py-2 bg-white hover:bg-accent text-black hover:text-white rounded-lg transition-all text-xs font-bold"
          >
            <Play size={14} fill="currentColor" />
            <span>Play</span>
          </Link>
          <button className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-white/30 transition-colors">
            <Plus size={16} />
          </button>
          <Link
            to={`/${content.type}/${content.id}`}
            className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-white/30 transition-colors"
          >
            <Info size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};
