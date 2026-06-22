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

  // 7 Content Rows as per JULES_TZ.md
  const trendingRows = useMemo(() => trending, [trending]);
  const newReleases = useMemo(() => movies.filter(m => m.year === 2024), [movies]);
  const popularMovies = useMemo(() => [...movies].sort((a, b) => b.rating - a.rating), [movies]);
  const tvSeries = useMemo(() => series, [series]);

  // Continue Watching (Mocked progress)
  const continueWatching = useMemo(() =>
    movies.slice(0, 3).map(m => ({ ...m, progress: Math.floor(Math.random() * 80) + 10 })),
    [movies]
  );

  const recommended = useMemo(() =>
    [...movies, ...series].sort(() => 0.5 - Math.random()).slice(0, 10),
    [movies, series]
  );

  const top10 = useMemo(() =>
    [...movies, ...series].sort((a, b) => b.rating - a.rating).slice(0, 10),
    [movies, series]
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B0B0F] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="pb-20">
      <HeroBanner content={trending[0] || movies[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48 space-y-4 md:space-y-8">
        {/* 1. Trending Now */}
        <MovieCarousel title="Trending Now" items={trendingRows} />

        {/* 2. New Releases */}
        <MovieCarousel title="New Releases" items={newReleases} />

        {/* 3. Popular Movies */}
        <MovieCarousel title="Popular Movies" items={popularMovies} />

        {/* 4. TV Series */}
        <MovieCarousel title="TV Series" items={tvSeries} />

        {/* 5. Continue Watching */}
        <MovieCarousel title="Continue Watching" items={continueWatching} />

        {/* 6. Recommended For You */}
        <MovieCarousel title="Recommended For You" items={recommended} />

        {/* 7. Top 10 */}
        <MovieCarousel title="Top 10 Global" items={top10} showRank />
      </div>
    </div>
  );
};
