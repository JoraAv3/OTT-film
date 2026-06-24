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

  // Row logic based on JULES_TZ.md Home content rows:
  // 1. Trending Now
  // 2. New Releases
  // 3. Popular Movies
  // 4. TV Series
  // 5. Continue Watching (progress bar)
  // 6. Recommended For You
  // 7. Top 10

  return (
    <div className="pb-20">
      <HeroBanner content={trending[0] || movies[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48">
        <MovieCarousel title="Trending Now" items={trending} />

        <MovieCarousel
          title="New Releases"
          items={movies.filter(m => m.year === 2024)}
        />

        <MovieCarousel
          title="Popular Movies"
          items={movies.filter(m => m.rating >= 8.0)}
        />

        <MovieCarousel
          title="TV Series"
          items={series}
        />

        <MovieCarousel
          title="Continue Watching"
          items={trending.slice(0, 4)}
          variant="progress"
        />

        <MovieCarousel
          title="Recommended For You"
          items={[...movies, ...series].sort(() => 0.5 - Math.random()).slice(0, 10)}
        />

        <MovieCarousel
          title="Top 10 Global"
          items={[...movies, ...series].sort((a, b) => b.rating - a.rating).slice(0, 10)}
          variant="top10"
        />
      </div>
    </div>
  );
};
