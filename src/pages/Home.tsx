import { useEffect, useState, useMemo } from 'react';
import { contentService } from '@/services/mock/content.service';
import { HeroBanner } from '@/widgets/HeroBanner';
import { MovieCarousel } from '@/widgets/MovieCarousel';
import { Content } from '@/types';

export const Home = () => {
  const [trending, setTrending] = useState<Content[]>([]);
  const [movies, setMovies] = useState<Content[]>([]);
  const [series, setSeries] = useState<Content[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const [t, m, s] = await Promise.all([
        contentService.getTrending(),
        contentService.getMovies(),
        contentService.getSeries()
      ]);
      setTrending(t);
      setMovies(m);
      setSeries(s);
      setIsLoading(false);
    };
    fetch();
  }, []);

  const trendingNow = useMemo(() => trending.slice(0, 10), [trending]);
  const newReleases = useMemo(() => movies.filter(m => m.year === 2024).slice(0, 10), [movies]);
  const popularMovies = useMemo(() => movies.filter(m => m.rating > 8.0).slice(0, 10), [movies]);
  const tvSeries = useMemo(() => series.slice(0, 10), [series]);
  const continueWatching = useMemo(() => [...movies, ...series].slice(5, 10), [movies, series]);
  const recommended = useMemo(() => [...movies, ...series].sort(() => Math.random() - 0.5).slice(0, 10), [movies, series]);
  const top10 = useMemo(() => [...movies, ...series].sort((a, b) => b.rating - a.rating).slice(0, 10), [movies, series]);

  if (isLoading) {
    return <div className="min-h-screen bg-[#0B0B0F] animate-pulse" />;
  }

  return (
    <div className="pb-20">
      <HeroBanner content={trending[0] || movies[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48">
        <MovieCarousel title="Trending Now" items={trendingNow} />
        <MovieCarousel title="New Releases" items={newReleases} />
        <MovieCarousel title="Popular Movies" items={popularMovies} />
        <MovieCarousel title="TV Series" items={tvSeries} />
        <MovieCarousel title="Continue Watching" items={continueWatching} variant="progress" />
        <MovieCarousel title="Recommended For You" items={recommended} />
        <MovieCarousel title="Top 10" items={top10} variant="top10" />
      </div>
    </div>
  );
};
