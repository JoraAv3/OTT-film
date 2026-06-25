export type AgeRating = '0+' | '6+' | '12+' | '16+' | '18+';

export interface MediaAssets {
  posterUrl: string;
  backdropUrl: string;
  trailerUrl?: string | null;
  videoUrl?: string;
  thumbnailUrl?: string;
}

export interface Actor {
  id: string;
  name: string;
  imageUrl?: string;
}

export interface Director {
  id: string;
  name: string;
}

export interface Genre {
  id: string;
  name: string;
}

export interface Cast {
  id: string;
  name: string;
  role: string;
  imageUrl?: string;
}

export interface BaseContent {
  id: string;
  title: string;
  description: string;
  year: number;
  genres: string[];
  ageRating: AgeRating;
  rating: number;
  isDemo: boolean;
  media: MediaAssets;
  cast: Cast[];
  director?: Director;
}

export interface Movie extends BaseContent {
  type: 'movie';
  duration: number; // in seconds
}

export interface Episode {
  id: string;
  number: number;
  title: string;
  description: string;
  duration: number;
  thumbnailUrl: string;
  videoUrl: string;
}

export interface Season {
  id: string;
  number: number;
  episodes: Episode[];
}

export interface Series extends BaseContent {
  type: 'series';
  seasons: Season[];
}

export type Content = Movie | Series;

export interface WatchProgress {
  contentId: string;
  userId: string;
  progress: number; // percentage 0-100
  lastPlayedAt: string;
}

export interface Favorite {
  contentId: string;
  userId: string;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  subscription?: {
    planId: string;
    status: 'active' | 'expired' | 'canceled';
    validUntil: string;
  };
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  isPopular?: boolean;
}
