import { useEffect, useState } from 'react';
import { contentService } from '@/services/mock/content.service';
import { HeroBanner } from '@/widgets/HeroBanner';
import { MovieCarousel } from '@/widgets/MovieCarousel';
import { Content } from '@/types';

export const Home = () => {
  const [trending, setTrending] = useState<Content[]>([]);
  const [movies, setMovies] = useState<Content[]>([]);
  const [series, setSeries] = useState<Content[]>([]);
  const [continueWatching, setContinueWatching] = useState<(Content & { progress: number })[]>([]);
  const [recommended, setRecommended] = useState<Content[]>([]);
  const [top10, setTop10] = useState<Content[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const [t, m, s, cw, rec, top] = await Promise.all([
        contentService.getTrending(),
        contentService.getMovies(),
        contentService.getSeries(),
        contentService.getWatchProgress(),
        contentService.getRecommended(),
        contentService.getTop10()
      ]);
      setTrending(t);
      setMovies(m);
      setSeries(s);
      setContinueWatching(cw);
      setRecommended(rec);
      setTop10(top);
      setIsLoading(false);
    };
    fetch();
  }, []);

  if (isLoading) {
    return <div className="min-h-screen bg-[#0B0B0F] animate-pulse" />;
  }

  return (
    <div className="pb-20">
      <HeroBanner content={trending[0] || movies[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48">
        {/* Row 1: Trending Now */}
        <MovieCarousel title="Trending Now" items={trending} />

        {/* Row 2: New Releases */}
        <MovieCarousel title="New Releases" items={movies.filter(m => m.year === 2024)} />

        {/* Row 3: Popular Movies */}
        <MovieCarousel title="Popular Movies" items={movies.sort((a, b) => b.rating - a.rating).slice(0, 10)} />

        {/* Row 4: TV Series */}
        <MovieCarousel title="TV Series" items={series} />

        {/* Row 5: Continue Watching (Conditional) */}
        {continueWatching.length > 0 && (
          <MovieCarousel title="Continue Watching" items={continueWatching} />
        )}

        {/* Row 6: Recommended For You */}
        <MovieCarousel title="Recommended For You" items={recommended} />

        {/* Row 7: Top 10 Global */}
        <MovieCarousel title="Top 10 Global" items={top10} isTop10 />
      </div>
    </div>
  );
};
