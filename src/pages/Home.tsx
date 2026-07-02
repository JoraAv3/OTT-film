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
      const [t, m, s, cw, r, top] = await Promise.all([
        contentService.getTrending(),
        contentService.getMovies(),
        contentService.getSeries(),
        contentService.getContinueWatching(),
        contentService.getRecommended(),
        contentService.getTop10()
      ]);
      setTrending(t);
      setMovies(m);
      setSeries(s);
      setContinueWatching(cw);
      setRecommended(r);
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
        <MovieCarousel title="Trending Now" items={trending} />
        <MovieCarousel title="New Releases" items={movies.filter(m => m.year === 2024)} />
        <MovieCarousel title="Popular Movies" items={movies.sort((a, b) => b.rating - a.rating).slice(0, 10)} />
        <MovieCarousel title="TV Series" items={series} />
        <MovieCarousel title="Continue Watching" items={continueWatching} />
        <MovieCarousel title="Recommended For You" items={recommended} />
        <MovieCarousel title="Top 10" items={top10} isTop10 />
      </div>
    </div>
  );
};
