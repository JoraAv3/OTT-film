import { useEffect, useState, useMemo } from 'react';
import { contentService } from '@/services/mock/content.service';
import { HeroBanner } from '@/widgets/HeroBanner';
import { MovieCarousel } from '@/widgets/MovieCarousel';
import { Content, WatchProgress } from '@/types';

export const Home = () => {
  const [trending, setTrending] = useState<Content[]>([]);
  const [movies, setMovies] = useState<Content[]>([]);
  const [series, setSeries] = useState<Content[]>([]);
  const [popular, setPopular] = useState<Content[]>([]);
  const [recommended, setRecommended] = useState<Content[]>([]);
  const [watchProgress, setWatchProgress] = useState<WatchProgress[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const [t, m, s, p, r, wp] = await Promise.all([
        contentService.getTrending(),
        contentService.getMovies(),
        contentService.getSeries(),
        contentService.getPopular(),
        contentService.getRecommended(),
        contentService.getWatchProgress()
      ]);
      setTrending(t);
      setMovies(m);
      setSeries(s);
      setPopular(p);
      setRecommended(r);
      setWatchProgress(wp);
      setIsLoading(false);
    };
    fetch();
  }, []);

  const continueWatchingItems = useMemo(() => {
    return watchProgress
      .map(wp => [...movies, ...series].find(i => i.id === wp.contentId))
      .filter((i): i is Content => i !== undefined);
  }, [watchProgress, movies, series]);

  const top10 = useMemo(() => {
    return [...movies, ...series]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 10);
  }, [movies, series]);

  const newReleases = useMemo(() => {
    return movies.filter(m => m.year === 2024);
  }, [movies]);

  if (isLoading) {
    return <div className="min-h-screen bg-[#0B0B0F] animate-pulse" />;
  }

  return (
    <div className="pb-20 bg-white dark:bg-[#0B0B0F] text-[#0B0B0F] dark:text-white transition-colors duration-300">
      <HeroBanner content={trending[0] || movies[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48">
        {/* 1. Trending Now */}
        <MovieCarousel title="Trending Now" items={trending} />

        {/* 2. New Releases */}
        <MovieCarousel title="New Releases" items={newReleases} />

        {/* 3. Popular Movies */}
        <MovieCarousel title="Popular Movies" items={popular.filter(i => i.type === 'movie')} />

        {/* 4. TV Series */}
        <MovieCarousel title="TV Series" items={series} />

        {/* 5. Continue Watching */}
        {continueWatchingItems.length > 0 && (
          <MovieCarousel title="Continue Watching" items={continueWatchingItems} />
        )}

        {/* 6. Recommended For You */}
        <MovieCarousel title="Recommended For You" items={recommended} />

        {/* 7. Top 10 */}
        <MovieCarousel title="Top 10" items={top10} showRank />
      </div>
    </div>
  );
};
