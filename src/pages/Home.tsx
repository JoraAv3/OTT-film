import { useEffect, useState } from 'react';
import { contentService } from '@/services/mock/content.service';
import { HeroBanner } from '@/widgets/HeroBanner';
import { MovieCarousel } from '@/widgets/MovieCarousel';
import { Content, WatchProgress } from '@/types';
import { useAuthStore } from '@/hooks/useAuthStore';

export const Home = () => {
  const [trending, setTrending] = useState<Content[]>([]);
  const [movies, setMovies] = useState<Content[]>([]);
  const [series, setSeries] = useState<Content[]>([]);
  const [popular, setPopular] = useState<Content[]>([]);
  const [recommended, setRecommended] = useState<Content[]>([]);
  const [top10, setTop10] = useState<Content[]>([]);
  const [watchProgress, setWatchProgress] = useState<WatchProgress[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuthStore();

  useEffect(() => {
    const fetch = async () => {
      const [t, m, s, p, r, t10, wp] = await Promise.all([
        contentService.getTrending(),
        contentService.getMovies(),
        contentService.getSeries(),
        contentService.getPopular(),
        contentService.getRecommended(),
        contentService.getTop10(),
        user ? contentService.getWatchProgress(user.id) : Promise.resolve([])
      ]);
      setTrending(t);
      setMovies(m);
      setSeries(s);
      setPopular(p);
      setRecommended(r);
      setTop10(t10);
      setWatchProgress(wp);
      setIsLoading(false);
    };
    fetch();
  }, [user]);

  if (isLoading) {
    return <div className="min-h-screen bg-[#0B0B0F] animate-pulse" />;
  }

  // Map watch progress to content
  const continueWatching = watchProgress.map(wp => {
    const content = [...movies, ...series].find(c => c.id === wp.contentId);
    return content ? { ...content, progress: wp.progress } : null;
  }).filter(Boolean) as (Content & { progress: number })[];

  return (
    <div className="pb-20">
      <HeroBanner content={trending[0] || movies[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48 space-y-8 md:space-y-12">
        {/* 1. Trending Now */}
        <MovieCarousel title="Trending Now" items={trending} />

        {/* 2. New Releases */}
        <MovieCarousel title="New Releases" items={movies.filter(m => m.year === 2024)} />

        {/* 3. Popular Movies */}
        <MovieCarousel title="Popular Movies" items={popular} />

        {/* 4. TV Series */}
        <MovieCarousel title="TV Series" items={series} />

        {/* 5. Continue Watching */}
        {continueWatching.length > 0 && (
          <MovieCarousel title="Continue Watching" items={continueWatching} />
        )}

        {/* 6. Recommended For You */}
        <MovieCarousel title="Recommended For You" items={recommended} />

        {/* 7. Top 10 */}
        <MovieCarousel title="Top 10" items={top10} isTop10 />
      </div>
    </div>
  );
};
