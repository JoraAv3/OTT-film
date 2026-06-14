import { useEffect, useState } from 'react';
import { contentService } from '@/services/mock/content.service';
import { HeroBanner } from '@/widgets/HeroBanner';
import { MovieCarousel } from '@/widgets/MovieCarousel';
import { Content } from '@/types';

export const Home = () => {
  const [trending, setTrending] = useState<Content[]>([]);
  const [newReleases, setNewReleases] = useState<Content[]>([]);
  const [popular, setPopular] = useState<Content[]>([]);
  const [series, setSeries] = useState<Content[]>([]);
  const [recommended, setRecommended] = useState<Content[]>([]);
  const [top10, setTop10] = useState<Content[]>([]);
  const [continueWatching, setContinueWatching] = useState<Content[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const [t, m, s] = await Promise.all([
        contentService.getTrending(),
        contentService.getMovies(),
        contentService.getSeries()
      ]);

      const all = [...m, ...s];

      setTrending(t);
      setNewReleases(m.filter(movie => movie.year === 2024));
      setPopular([...m].sort((a, b) => b.rating - a.rating).slice(0, 10));
      setSeries(s);
      setRecommended([...all].sort(() => 0.5 - Math.random()).slice(0, 10));
      setTop10([...all].sort((a, b) => b.rating - a.rating).slice(0, 10));

      // Simulating continue watching for the first 3 items
      setContinueWatching(all.slice(0, 3));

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

      <div className="relative z-10 -mt-24 md:-mt-48 space-y-8 md:space-y-12">
        <MovieCarousel title="Trending Now" items={trending} />
        <MovieCarousel title="New Releases" items={newReleases} />
        <MovieCarousel title="Popular Movies" items={popular} />
        <MovieCarousel title="TV Series" items={series} />
        <MovieCarousel title="Continue Watching" items={continueWatching} isContinueWatching />
        <MovieCarousel title="Recommended For You" items={recommended} />
        <MovieCarousel title="Top 10" items={top10} isTop10 />
      </div>
    </div>
  );
};
