import { Link } from 'react-router-dom';
import { Play, Plus, Star } from 'lucide-react';
import { Content } from '@/types';
import { cn } from '@/shared/lib/utils';

interface MovieCardProps {
  content: Content;
  className?: string;
  rank?: number;
  progress?: number;
}

export const MovieCard = ({ content, className, rank, progress }: MovieCardProps) => {
  return (
    <div className={cn(
      "group relative flex-none transition-all duration-300 transform hover:scale-110 hover:z-20",
      rank ? "w-[180px] md:w-[240px]" : "w-[140px] md:w-[180px]",
      className
    )}>
      {rank && (
        <div className="absolute -left-4 md:-left-8 bottom-0 z-10 select-none pointer-events-none">
          <span className="text-7xl md:text-9xl font-black text-zinc-400/50 dark:text-white/20 tracking-tighter"
                style={{ WebkitTextStroke: '2px currentColor', WebkitTextFillColor: 'transparent' }}>
            {rank}
          </span>
        </div>
      )}

      <Link to={`/${content.type}/${content.id}`} className={cn("block", rank && "ml-8 md:ml-12")}>
        <div className="aspect-[2/3] rounded-lg overflow-hidden bg-gray-200 dark:bg-[#1C1C24] shadow-lg relative">
          <img
            src={content.media.posterUrl}
            alt={content.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:brightness-50"
            loading="lazy"
          />

          {content.isDemo && (
            <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-accent/80 backdrop-blur-sm text-white text-[8px] font-bold rounded uppercase tracking-wider">
              Demo
            </div>
          )}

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
      <div className={cn(
        "absolute inset-0 p-3 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none",
        rank && "pl-11 md:pl-15"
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
};
