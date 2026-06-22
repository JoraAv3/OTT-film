import { Link } from 'react-router-dom';
import { Play, Plus, Star } from 'lucide-react';
import { Content } from '@/types';
import { cn } from '@/shared/lib/utils';
import React from 'react';

interface MovieCardProps {
  content: Content;
  className?: string;
  rank?: number;
  progress?: number;
}

export const MovieCard = React.memo(({ content, className, rank, progress }: MovieCardProps) => {
  return (
    <div className={cn(
      "group relative flex-none transition-all duration-300 transform hover:scale-110 hover:z-20",
      rank ? "w-[200px] md:w-[280px]" : "w-[140px] md:w-[180px]",
      className
    )}>
      <Link to={`/${content.type}/${content.id}`}>
        <div className="flex items-end">
          {rank && (
            <div className="relative -mr-12 md:-mr-20 z-10 select-none">
              <span className="text-[120px] md:text-[180px] font-black leading-none text-transparent stroke-gray-500/30 stroke-2" style={{ WebkitTextStroke: '2px rgba(107, 107, 123, 0.5)' }}>
                {rank}
              </span>
            </div>
          )}
          <div className="aspect-[2/3] w-full rounded-lg overflow-hidden bg-gray-200 dark:bg-[#1C1C24] shadow-lg relative">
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
        </div>
      </Link>

      {/* Hover Info Overlay */}
      <div className={cn(
        "absolute inset-0 p-3 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none",
        rank && "ml-[20%] md:ml-[30%]"
      )}>
        <h3 className="text-white text-sm font-bold truncate">{content.title}</h3>
        <div className="flex items-center gap-2 mt-1">
          <div className="flex items-center text-[10px] text-yellow-400">
            <Star size={10} fill="currentColor" />
            <span className="ml-0.5">{content.rating}</span>
          </div>
          <span className="text-[10px] text-gray-300">{content.year}</span>
          <span className="text-[10px] px-1 border border-gray-500 rounded text-gray-300 uppercase">{content.ageRating}</span>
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
});

MovieCard.displayName = 'MovieCard';
