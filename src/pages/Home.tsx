import { useEffect, useState, useMemo } from 'react';
import { contentService } from '@/services/mock/content.service';
import { HeroBanner } from '@/widgets/HeroBanner';
import { MovieCarousel } from '@/widgets/MovieCarousel';
import { Content } from '@/types';

export const Home = () => {
  const [trending, setTrending] = useState<Content[]>([]);
  const [movies, setMovies] = useState<Content[]>([]);
  const [series, setSeries] = useState<Content[]>([]);
  const [continueWatching, setContinueWatching] = useState<{ content: Content; progress: number }[]>([]);
  const [top10, setTop10] = useState<Content[]>([]);
  const [recommended, setRecommended] = useState<Content[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [t, m, s, cw, t10, r] = await Promise.all([
          contentService.getTrending(),
          contentService.getMovies(),
          contentService.getSeries(),
          contentService.getContinueWatching(),
          contentService.getTop10(),
          contentService.getRecommended(),
        ]);
        setTrending(t);
        setMovies(m);
        setSeries(s);
        setContinueWatching(cw);
        setTop10(t10);
        setRecommended(r);
      } catch (error) {
        console.error('Failed to fetch home data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const newReleases = useMemo(() => movies.filter(m => m.year === 2024), [movies]);
  const actionThrillers = useMemo(() => movies.filter(m => m.genres.includes('Action') || m.genres.includes('Thriller')), [movies]);
  const awardWinning = useMemo(() => [...movies, ...series].filter(i => i.rating >= 8.5), [movies, series]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B0B0F] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="pb-20">
      <HeroBanner content={trending[0] || movies[0]} />

      <div className="relative z-10 -mt-24 md:-mt-48 space-y-2 md:space-y-6">
        <MovieCarousel title="Trending Now" items={trending} />
        <MovieCarousel title="New Releases" items={newReleases} />

        {continueWatching.length > 0 && (
          <MovieCarousel
            title="Continue Watching"
            items={continueWatching.map(item => ({ ...item.content, progress: item.progress }))}
          />
        )}

        <MovieCarousel title="Top 10 Global" items={top10} isTop10 />
        <MovieCarousel title="Recommended For You" items={recommended} />
        <MovieCarousel title="Action Thrillers" items={actionThrillers} />
        <MovieCarousel title="Award Winning" items={awardWinning} />
      </div>
    </div>
  );
};
