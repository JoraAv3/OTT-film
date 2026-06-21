import { MOCK_MOVIES, MOCK_SERIES, MOCK_WATCH_PROGRESS } from '@/data/mocks';
import { Content, Movie, Series, WatchProgress } from '@/types';

const DELAY = 500;

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const contentService = {
  getTrending: async (): Promise<Content[]> => {
    await delay(DELAY);
    return [...MOCK_MOVIES, ...MOCK_SERIES].sort((a, b) => b.rating - a.rating).slice(0, 10);
  },

  getMovies: async (): Promise<Movie[]> => {
    await delay(DELAY);
    return MOCK_MOVIES;
  },

  getSeries: async (): Promise<Series[]> => {
    await delay(DELAY);
    return MOCK_SERIES;
  },

  getContentById: async (id: string): Promise<Content | undefined> => {
    await delay(DELAY);
    return [...MOCK_MOVIES, ...MOCK_SERIES].find(c => c.id === id);
  },

  getWatchProgress: async (userId: string): Promise<WatchProgress[]> => {
    await delay(DELAY);
    return MOCK_WATCH_PROGRESS.map(wp => ({
      ...wp,
      content: [...MOCK_MOVIES, ...MOCK_SERIES].find(c => c.id === wp.contentId)
    }));
  },

  getRecommended: async (): Promise<Content[]> => {
    await delay(DELAY);
    return [...MOCK_MOVIES, ...MOCK_SERIES].filter(c => c.rating > 8.0).slice(0, 10);
  },

  getTop10: async (): Promise<Content[]> => {
    await delay(DELAY);
    return [...MOCK_MOVIES, ...MOCK_SERIES].sort((a, b) => b.rating - a.rating).slice(0, 10);
  },

  searchContent: async (query: string): Promise<Content[]> => {
    await delay(DELAY);
    const q = query.toLowerCase();
    return [...MOCK_MOVIES, ...MOCK_SERIES].filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.genres.some(g => g.toLowerCase().includes(q)) ||
      c.description.toLowerCase().includes(q)
    );
  }
};
