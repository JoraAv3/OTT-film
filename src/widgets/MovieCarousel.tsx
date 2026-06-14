import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MovieCard } from '@/shared/ui/MovieCard';
import { Content } from '@/types';
import { cn } from '@/shared/lib/utils';

interface MovieCarouselProps {
  title: string;
  items: Content[];
  isContinueWatching?: boolean;
  isTop10?: boolean;
}

export const MovieCarousel = ({ title, items, isContinueWatching, isTop10 }: MovieCarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left'
        ? scrollLeft - clientWidth * 0.8
        : scrollLeft + clientWidth * 0.8;

      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  if (items.length === 0) return null;

  return (
    <section className="py-4 md:py-6 group/carousel relative overflow-hidden">
      <div className="flex items-center justify-between px-4 md:px-12 mb-4">
        <h2 className="text-lg md:text-2xl font-bold tracking-tight">{title}</h2>
        <button className="text-xs md:text-sm font-semibold text-gray-500 hover:text-accent transition-colors">
          View All
        </button>
      </div>

      <div className="relative group">
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-30 w-12 md:w-16 bg-gradient-to-r from-black/80 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex items-center justify-center hover:bg-black/60"
          aria-label="Scroll left"
        >
          <ChevronLeft size={40} />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-3 md:gap-5 overflow-x-auto px-4 md:px-12 no-scrollbar scroll-smooth"
        >
          {items.map((item, index) => (
            <div key={item.id} className="flex flex-none items-end">
              {isTop10 && (
                <div className="relative z-10 -mr-8 md:-mr-12 mb-[-10px] md:mb-[-20px] pointer-events-none select-none">
                  <span className="text-[120px] md:text-[200px] font-black leading-none text-black dark:text-white drop-shadow-[0_0_15px_rgba(0,0,0,0.5)] outline-text transition-transform duration-300 group-hover:scale-110">
                    {index + 1}
                  </span>
                </div>
              )}
              <MovieCard
                content={item}
                progress={isContinueWatching ? (index === 0 ? 85 : index === 1 ? 40 : 15) : undefined}
                className={cn(isTop10 && "ml-4 md:ml-8")}
              />
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-30 w-12 md:w-16 bg-gradient-to-l from-black/80 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex items-center justify-center hover:bg-black/60"
          aria-label="Scroll right"
        >
          <ChevronRight size={40} />
        </button>
      </div>
    </section>
  );
};
