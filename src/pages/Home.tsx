import { useEffect, useState } from 'react';
import { contentService } from '@/services/mock/content.service';
import { HeroBanner } from '@/widgets/HeroBanner';
import { MovieCarousel } from '@/widgets/MovieCarousel';
import { Content, WatchProgress } from '@/types';
import { useAuthStore } from '@/hooks/useAuthStore';

export const Home = () => {
  const [trending, setTrending] = useState<Content[]>([]);
  const [newReleases, setNewReleases] = useState<Content[]>([]);
  const [popularMovies, setPopularMovies] = useState<Content[]>([]);
  const [series, setSeries] = useState<Content[]>([]);
  const [continueWatching, setContinueWatching] = useState<WatchProgress[]>([]);
  const [recommended, setRecommended] = useState<Content[]>([]);
  const [top10, setTop10] = useState<Content[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const { user } = useAuthStore();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          trendingData,
          moviesData,
          seriesData,
          watchProgressData,
          recommendedData,
          top10Data
        ] = await Promise.all([
          contentService.getTrending(),
          contentService.getMovies(),
          contentService.getSeries(),
          user ? contentService.getWatchProgress(user.id) : Promise.resolve([]),
          contentService.getRecommended(),
          contentService.getTop10()
        ]);

        setTrending(trendingData);
        setNewReleases(moviesData.filter(m => m.year === 2024));
        setPopularMovies(moviesData.filter(m => m.rating >= 8.0));
        setSeries(seriesData);
        setContinueWatching(watchProgressData);
        setRecommended(recommendedData);
        setTop10(top10Data);
      } catch (error) {
        console.error("Failed to fetch home page data", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B0B0F] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="pb-20">
      <HeroBanner content={trending[0] || newReleases[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48 space-y-4 md:space-y-8">
        {/* 1. Trending Now */}
        <MovieCarousel title="Trending Now" items={trending} />

        {/* 2. New Releases */}
        <MovieCarousel title="New Releases" items={newReleases} />

        {/* 3. Popular Movies */}
        <MovieCarousel title="Popular Movies" items={popularMovies} />

        {/* 4. TV Series */}
        <MovieCarousel title="TV Series" items={series} />

        {/* 5. Continue Watching (progress bar) */}
        {continueWatching.length > 0 && (
          <MovieCarousel title="Continue Watching" items={continueWatching} />
        )}

        {/* 6. Recommended For You */}
        <MovieCarousel title="Recommended For You" items={recommended} />

        {/* 7. Top 10 */}
        <MovieCarousel title="Top 10" items={top10} isRanked />
      </div>
    </div>
  );
};
