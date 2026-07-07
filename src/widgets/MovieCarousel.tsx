import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MovieCard } from '@/shared/ui/MovieCard';
import { Content } from '@/types';
import { cn } from '@/shared/lib/utils';

interface MovieCarouselProps {
  title: string;
  items: Content[];
  variant?: 'default' | 'top10';
}

export const MovieCarousel = ({ title, items, variant = 'default' }: MovieCarouselProps) => {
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
    <section className="py-4 md:py-8 group/carousel relative">
      <div className="flex items-center justify-between px-4 md:px-12 mb-4">
        <h2 className="text-lg md:text-2xl font-bold tracking-tight">{title}</h2>
        <button className="text-xs md:text-sm font-semibold text-gray-500 hover:text-accent transition-colors">
          See All
        </button>
      </div>

      <div className="relative">
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-30 w-12 bg-black/40 text-white opacity-0 group-hover/carousel:opacity-100 transition-opacity hidden md:flex items-center justify-center hover:bg-black/60"
        >
          <ChevronLeft size={32} />
        </button>

        <div
          ref={scrollRef}
          className={cn(
            "flex overflow-x-auto px-4 md:px-12 no-scrollbar scroll-smooth",
            variant === 'top10' ? "gap-12 md:gap-20 py-4" : "gap-3 md:gap-4"
          )}
        >
          {items.map((item, index) => (
            <div key={item.id} className="relative flex-none">
              {variant === 'top10' && (
                <span className="absolute -left-8 md:-left-12 bottom-0 text-[120px] md:text-[180px] font-black leading-none stroke-text select-none z-0">
                  {index + 1}
                </span>
              )}
              <MovieCard content={item} className={variant === 'top10' ? "relative z-10" : ""} />
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-30 w-12 bg-black/40 text-white opacity-0 group-hover/carousel:opacity-100 transition-opacity hidden md:flex items-center justify-center hover:bg-black/60"
        >
          <ChevronRight size={32} />
        </button>
      </div>
    </section>
  );
};
