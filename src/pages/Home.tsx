import { useEffect, useState, useMemo } from 'react';
import { contentService } from '@/services/mock/content.service';
import { HeroBanner } from '@/widgets/HeroBanner';
import { MovieCarousel } from '@/widgets/MovieCarousel';
import { Content, WatchProgress } from '@/types';

export const Home = () => {
  const [movies, setMovies] = useState<Content[]>([]);
  const [series, setSeries] = useState<Content[]>([]);
  const [watchProgress, setWatchProgress] = useState<WatchProgress[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const [m, s, p] = await Promise.all([
        contentService.getMovies(),
        contentService.getSeries(),
        contentService.getUserProgress()
      ]);
      setMovies(m);
      setSeries(s);
      setWatchProgress(p || []);
      setIsLoading(false);
    };
    fetch();
  }, []);

  const trending = useMemo(() => [...movies, ...series].sort((a, b) => b.rating - a.rating).slice(0, 10), [movies, series]);
  const newReleases = useMemo(() => movies.filter(m => m.year === 2024).slice(0, 10), [movies]);
  const popularMovies = useMemo(() => movies.filter(m => m.rating >= 8.0).slice(0, 10), [movies]);
  const recommended = useMemo(() => [...movies, ...series].sort(() => 0.5 - Math.random()).slice(0, 10), [movies, series]);
  const top10 = useMemo(() => [...movies, ...series].sort((a, b) => b.rating - a.rating).slice(0, 10), [movies, series]);

  const continueWatching = useMemo(() => {
    return watchProgress.map(progress => {
      const content = [...movies, ...series].find(c => c.id === progress.contentId);
      return content ? { ...content, progress: progress.progress } : null;
    }).filter(Boolean) as (Content & { progress: number })[];
  }, [watchProgress, movies, series]);

  if (isLoading) {
    return <div className="min-h-screen bg-[#0B0B0F] animate-pulse" />;
  }

  return (
    <div className="pb-20">
      <HeroBanner content={trending[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48">
        {/* 1. Trending Now */}
        <MovieCarousel title="Trending Now" items={trending} />

        {/* 2. New Releases */}
        <MovieCarousel title="New Releases" items={newReleases} />

        {/* 3. Popular Movies */}
        <MovieCarousel title="Popular Movies" items={popularMovies} />

        {/* 4. TV Series */}
        <MovieCarousel title="TV Series" items={series} />

        {/* 5. Continue Watching */}
        {continueWatching.length > 0 && (
          <MovieCarousel
            title="Continue Watching"
            items={continueWatching}
          />
        )}

        {/* 6. Recommended For You */}
        <MovieCarousel title="Recommended For You" items={recommended} />

        {/* 7. Top 10 */}
        <MovieCarousel title="Top 10 in Lumina" items={top10} showRank />
      </div>
    </div>
  );
};
