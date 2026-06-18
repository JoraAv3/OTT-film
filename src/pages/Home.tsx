import { useEffect, useState } from 'react';
import { contentService } from '@/services/mock/content.service';
import { HeroBanner } from '@/widgets/HeroBanner';
import { MovieCarousel } from '@/widgets/MovieCarousel';
import { Content } from '@/types';

export const Home = () => {
  const [trending, setTrending] = useState<Content[]>([]);
  const [newReleases, setNewReleases] = useState<Content[]>([]);
  const [popular, setPopular] = useState<Content[]>([]);
  const [tvSeries, setTvSeries] = useState<Content[]>([]);
  const [continueWatching, setContinueWatching] = useState<(Content & { progress: number })[]>([]);
  const [recommended, setRecommended] = useState<Content[]>([]);
  const [top10, setTop10] = useState<Content[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const [t, m, p, s, cw, r, t10] = await Promise.all([
        contentService.getTrending(),
        contentService.getMovies(),
        contentService.getPopular(),
        contentService.getSeries(),
        contentService.getContinueWatching(),
        contentService.getRecommended(),
        contentService.getTop10()
      ]);
      setTrending(t);
      setNewReleases(m.filter(movie => movie.year === 2024).slice(0, 10));
      setPopular(p);
      setTvSeries(s);
      setContinueWatching(cw);
      setRecommended(r);
      setTop10(t10);
      setIsLoading(false);
    };
    fetch();
  }, []);

  if (isLoading) {
    return <div className="min-h-screen bg-[#0B0B0F] animate-pulse" />;
  }

  return (
    <div className="pb-20">
      <HeroBanner content={trending[0] || newReleases[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48">
        {/* 1. Trending Now */}
        <MovieCarousel title="Trending Now" items={trending} />

        {/* 2. New Releases */}
        <MovieCarousel title="New Releases" items={newReleases} />

        {/* 3. Popular Movies */}
        <MovieCarousel title="Popular Movies" items={popular} />

        {/* 4. TV Series */}
        <MovieCarousel title="TV Series" items={tvSeries} />

        {/* 5. Continue Watching */}
        {continueWatching.length > 0 && (
          <MovieCarousel title="Continue Watching" items={continueWatching} />
        )}

        {/* 6. Recommended For You */}
        <MovieCarousel title="Recommended For You" items={recommended} />

        {/* 7. Top 10 */}
        <MovieCarousel title="Top 10" items={top10} variant="top10" />
      </div>
    </div>
  );
};
