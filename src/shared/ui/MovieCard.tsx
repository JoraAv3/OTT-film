import { Link } from 'react-router-dom';
import { Play, Plus, Star } from 'lucide-react';
import { Content } from '@/types';
import { cn } from '@/shared/lib/utils';

interface MovieCardProps {
  content: Content & { progress?: number };
  className?: string;
  rank?: number;
}

export const MovieCard = ({ content, className, rank }: MovieCardProps) => {
  return (
    <div className={cn(
      "group relative flex-none transition-all duration-300 transform hover:scale-110 hover:z-20",
      rank ? "w-[200px] md:w-[260px] ml-12 md:ml-20" : "w-[140px] md:w-[180px]",
      className
    )}>
      {rank && (
        <div className="absolute -left-12 md:-left-20 bottom-0 top-0 flex items-center justify-center select-none pointer-events-none">
          <span className="text-[120px] md:text-[180px] font-black leading-none text-transparent stroke-text opacity-50 transition-opacity group-hover:opacity-100">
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

          {content.progress !== undefined && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
              <div
                className="h-full bg-accent transition-all duration-1000"
                style={{ width: `${content.progress}%` }}
              />
            </div>
          )}
        </div>
      </Link>

      {/* Hover Info Overlay */}
      <div className="absolute inset-0 p-3 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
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

      <style dangerouslySetInnerHTML={{ __html: `
        .stroke-text {
          -webkit-text-stroke: 2px rgba(255, 255, 255, 0.4);
          text-shadow: 0 0 30px rgba(0,0,0,0.5);
        }
        .dark .stroke-text {
          -webkit-text-stroke: 2px rgba(255, 255, 255, 0.2);
        }
      `}} />
    </div>
  );
};
