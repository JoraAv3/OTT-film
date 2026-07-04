import { useEffect, useState, useMemo } from 'react';
import { contentService } from '@/services/mock/content.service';
import { HeroBanner } from '@/widgets/HeroBanner';
import { MovieCarousel } from '@/widgets/MovieCarousel';
import { Content, WatchProgress } from '@/types';
import { MovieCard } from '@/shared/ui/MovieCard';

export const Home = () => {
  const [trending, setTrending] = useState<Content[]>([]);
  const [movies, setMovies] = useState<Content[]>([]);
  const [series, setSeries] = useState<Content[]>([]);
  const [recommended, setRecommended] = useState<Content[]>([]);
  const [watchProgress, setWatchProgress] = useState<WatchProgress[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const [t, m, s, r, wp] = await Promise.all([
        contentService.getTrending(),
        contentService.getMovies(),
        contentService.getSeries(),
        contentService.getRecommended(),
        contentService.getWatchProgress()
      ]);
      setTrending(t);
      setMovies(m);
      setSeries(s);
      setRecommended(r);
      setWatchProgress(wp);
      setIsLoading(false);
    };
    fetch();
  }, []);

  const continueWatchingItems = useMemo(() => {
    return watchProgress.map(wp => {
      const content = [...movies, ...series].find(c => c.id === wp.contentId);
      return content ? { ...content, progress: wp.progress } : null;
    }).filter(Boolean) as (Content & { progress: number })[];
  }, [watchProgress, movies, series]);

  const top10 = useMemo(() => {
    return [...movies, ...series].sort((a, b) => b.rating - a.rating).slice(0, 10);
  }, [movies, series]);

  if (isLoading) {
    return <div className="min-h-screen bg-[#0B0B0F] animate-pulse" />;
  }

  return (
    <div className="pb-20">
      <HeroBanner content={trending[0] || movies[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48">
        <MovieCarousel title="Trending Now" items={trending} />
        <MovieCarousel title="New Releases" items={movies.filter(m => m.year === 2024)} />
        <MovieCarousel title="Popular Movies" items={movies.filter(m => m.rating > 8.0)} />
        <MovieCarousel title="TV Series" items={series} />

        {continueWatchingItems.length > 0 && (
          <section className="py-8">
            <div className="px-4 md:px-12 mb-4">
              <h2 className="text-lg md:text-2xl font-bold tracking-tight">Continue Watching</h2>
            </div>
            <div className="flex gap-4 overflow-x-auto px-4 md:px-12 no-scrollbar">
              {continueWatchingItems.map(item => (
                <MovieCard key={item.id} content={item} progress={item.progress} />
              ))}
            </div>
          </section>
        )}

        <MovieCarousel title="Recommended For You" items={recommended} />

        <section className="py-8">
          <div className="px-4 md:px-12 mb-4">
            <h2 className="text-lg md:text-2xl font-bold tracking-tight">Top 10</h2>
          </div>
          <div className="flex gap-12 overflow-x-auto px-4 md:px-12 no-scrollbar pb-10">
            {top10.map((item, index) => (
              <MovieCard key={item.id} content={item} rank={index + 1} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
