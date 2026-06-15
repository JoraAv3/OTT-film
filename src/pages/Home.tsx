import { useEffect, useState } from 'react';
import { contentService } from '@/services/mock/content.service';
import { HeroBanner } from '@/widgets/HeroBanner';
import { MovieCarousel } from '@/widgets/MovieCarousel';
import { Content, WatchProgress } from '@/types';

export const Home = () => {
  const [trending, setTrending] = useState<Content[]>([]);
  const [movies, setMovies] = useState<Content[]>([]);
  const [series, setSeries] = useState<Content[]>([]);
  const [recommended, setRecommended] = useState<Content[]>([]);
  const [top10, setTop10] = useState<Content[]>([]);
  const [watchProgress, setWatchProgress] = useState<WatchProgress[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const [t, m, s, r, t10, wp] = await Promise.all([
        contentService.getTrending(),
        contentService.getMovies(),
        contentService.getSeries(),
        contentService.getRecommended(),
        contentService.getTop10(),
        contentService.getWatchProgress()
      ]);
      setTrending(t);
      setMovies(m);
      setSeries(s);
      setRecommended(r);
      setTop10(t10);
      setWatchProgress(wp);
      setIsLoading(false);
    };
    fetch();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B0B0F] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const continueWatchingItems = watchProgress
    .map(wp => [...movies, ...series].find(i => i.id === wp.contentId))
    .filter((i): i is Content => !!i);

  return (
    <div className="pb-20">
      <HeroBanner content={trending[0] || movies[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48 space-y-4 md:space-y-8">
        <MovieCarousel title="Trending Now" items={trending} />

        <MovieCarousel title="New Releases" items={movies.filter(m => m.year === 2024)} />

        <MovieCarousel title="Popular Movies" items={movies.filter(m => m.rating > 7.5)} />

        <MovieCarousel title="TV Series" items={series} />

        {continueWatchingItems.length > 0 && (
          <MovieCarousel
            title="Continue Watching"
            items={continueWatchingItems}
            watchProgress={watchProgress}
          />
        )}

        <MovieCarousel title="Recommended For You" items={recommended} />

        <MovieCarousel
          title="Top 10"
          items={top10}
          isTop10
        />
      </div>
    </div>
  );
};
