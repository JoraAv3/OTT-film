import { useEffect, useState, useMemo } from 'react';
import { contentService } from '@/services/mock/content.service';
import { HeroBanner } from '@/widgets/HeroBanner';
import { MovieCarousel } from '@/widgets/MovieCarousel';
import { Content, Movie, Series, WatchProgress } from '@/types';

export const Home = () => {
  const [trending, setTrending] = useState<Content[]>([]);
  const [newReleases, setNewReleases] = useState<Content[]>([]);
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [series, setSeries] = useState<Series[]>([]);
  const [watchProgress, setWatchProgress] = useState<WatchProgress[]>([]);
  const [recommended, setRecommended] = useState<Content[]>([]);
  const [top10, setTop10] = useState<Content[]>([]);
  const [allContent, setAllContent] = useState<Content[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const [t, m, s, p, r, top, wp] = await Promise.all([
        contentService.getTrending(),
        contentService.getMovies(),
        contentService.getSeries(),
        contentService.getPopular(),
        contentService.getRecommended(),
        contentService.getTop10(),
        contentService.getWatchProgress()
      ]);

      setTrending(t);
      setNewReleases(m.filter(movie => movie.year === 2024));
      setPopularMovies(m.filter(movie => movie.rating > 8.0));
      setSeries(s);
      setWatchProgress(wp);
      setRecommended(r);
      setTop10(top);
      setAllContent([...m, ...s]);
      setIsLoading(false);
    };
    fetch();
  }, []);

  // Map watch progress to content items
  const continueWatchingItems = useMemo(() => {
    return watchProgress
      .map(progress => {
        const item = allContent.find(c => c.id === progress.contentId);
        if (item) {
          return { ...item, progress: progress.progress };
        }
        return null;
      })
      .filter((item): item is Content & { progress: number } => item !== null);
  }, [watchProgress, allContent]);

  if (isLoading) {
    return <div className="min-h-screen bg-[#0B0B0F] animate-pulse" />;
  }

  return (
    <div className="pb-20">
      <HeroBanner content={trending[0] || newReleases[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48 space-y-2 md:space-y-6">
        {/* 1. Trending Now */}
        <MovieCarousel title="Trending Now" items={trending} />

        {/* 2. New Releases */}
        <MovieCarousel title="New Releases" items={newReleases} />

        {/* 3. Popular Movies */}
        <MovieCarousel title="Popular Movies" items={popularMovies} />

        {/* 4. TV Series */}
        <MovieCarousel title="TV Series" items={series} />

        {/* 5. Continue Watching (progress bar) */}
        {continueWatchingItems.length > 0 && (
          <MovieCarousel title="Continue Watching" items={continueWatchingItems} />
        )}

        {/* 6. Recommended For You */}
        <MovieCarousel title="Recommended For You" items={recommended} />

        {/* 7. Top 10 */}
        <MovieCarousel title="Top 10" items={top10} isTop10 />
      </div>
    </div>
  );
};
