import { useEffect, useState } from 'react';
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

  if (isLoading) {
    return <div className="min-h-screen bg-[#0B0B0F] animate-pulse" />;
  }

  const continueWatching = [...movies, ...series].filter(i => i.watchProgress);
  const recommended = [...movies, ...series].filter(i => i.rating > 8).sort(() => 0.5 - Math.random());
  const top10 = [...movies, ...series].sort((a, b) => b.rating - a.rating).slice(0, 10);

  return (
    <div className="pb-20">
      <HeroBanner content={trending[0] || movies[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48">
        <MovieCarousel title="Trending Now" items={trending} />
        <MovieCarousel title="New Releases" items={movies.filter(m => m.year === 2024)} />
        <MovieCarousel title="Popular Movies" items={movies.filter(m => m.rating > 7.5)} />
        <MovieCarousel title="TV Series" items={series} />
        {continueWatching.length > 0 && (
          <MovieCarousel title="Continue Watching" items={continueWatching} />
        )}
        <MovieCarousel title="Recommended For You" items={recommended} />
        <MovieCarousel title="Top 10" items={top10} />
      </div>
    </div>
  );
};
