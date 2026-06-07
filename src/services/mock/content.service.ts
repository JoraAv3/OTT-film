import { MOCK_MOVIES, MOCK_SERIES, MOCK_WATCH_PROGRESS } from '@/data/mocks';
import { Content, WatchProgress, Movie, Series } from '@/types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const contentService = {
  async getTrending(): Promise<Content[]> {
    await delay(500);
    return [...MOCK_MOVIES, ...MOCK_SERIES].sort((a, b) => b.rating - a.rating).slice(0, 10);
  },

  async getMovies(): Promise<Movie[]> {
    await delay(500);
    return MOCK_MOVIES;
  },

  async getSeries(): Promise<Series[]> {
    await delay(500);
    return MOCK_SERIES;
  },

  async getContentById(id: string): Promise<Content | undefined> {
    await delay(300);
    return [...MOCK_MOVIES, ...MOCK_SERIES].find(c => c.id === id);
  },

  async getWatchProgress(userId: string): Promise<WatchProgress[]> {
    await delay(300);
    return MOCK_WATCH_PROGRESS.filter(wp => wp.userId === userId);
  },

  async getPopular(): Promise<Content[]> {
    await delay(500);
    return [...MOCK_MOVIES].sort((a, b) => b.rating - a.rating).slice(0, 10);
  },

  async getRecommended(): Promise<Content[]> {
    await delay(500);
    return [...MOCK_MOVIES, ...MOCK_SERIES].filter(c => c.rating > 8).sort(() => Math.random() - 0.5).slice(0, 10);
  },

  async getTop10(): Promise<Content[]> {
    await delay(500);
    return [...MOCK_MOVIES, ...MOCK_SERIES].sort((a, b) => b.rating - a.rating).slice(0, 10);
  },

  async searchContent(query: string): Promise<Content[]> {
    await delay(300);
    const q = query.toLowerCase();
    return [...MOCK_MOVIES, ...MOCK_SERIES].filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.genres.some(g => g.toLowerCase().includes(q)) ||
      c.cast.some(ca => ca.name.toLowerCase().includes(q))
    );
  }
};
