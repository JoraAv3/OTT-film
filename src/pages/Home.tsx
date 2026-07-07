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
  const [continueWatching, setContinueWatching] = useState<Content[]>([]);
  const [recommended, setRecommended] = useState<Content[]>([]);
  const [top10, setTop10] = useState<Content[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const [t, nr, p, s, cw, r, t10] = await Promise.all([
        contentService.getTrending(),
        contentService.getMovies().then(m => m.filter(i => i.year === 2024)),
        contentService.getPopular(),
        contentService.getSeries(),
        contentService.getContinueWatching(),
        contentService.getRecommended(),
        contentService.getTop10()
      ]);
      setTrending(t);
      setNewReleases(nr);
      setPopular(p);
      setSeries(s);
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
      <HeroBanner content={trending[0] || popular[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48 space-y-2 md:space-y-4">
        <MovieCarousel title="Trending Now" items={trending} />
        <MovieCarousel title="New Releases" items={newReleases} />
        <MovieCarousel title="Popular Movies" items={popular.filter(i => i.type === 'movie')} />
        <MovieCarousel title="TV Series" items={series} />
        <MovieCarousel title="Continue Watching" items={continueWatching} />
        <MovieCarousel title="Recommended For You" items={recommended} />
        <MovieCarousel title="Top 10" items={top10} variant="top10" />
      </div>
    </div>
  );
};
