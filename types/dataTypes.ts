import { User } from './contextTypes';

export type Movie = {
  id: string;
  title: string;
  release_year: number;
  poster: string;
  genres: string[];
  description: string;
  director: string;
  quotes_count: number;
};

export type Quote = {
  id: string;
  movie_id: string;
  text: string;
  image: string;
  likes_count: number;
  comments_count: number;
  has_liked: boolean;
  comments: Comment[];
};

export type Comment = {
  id: string;
  user_id: string;
  quote_id: string;
  text: string;
  user: User;
};

export type Notification = {
  id: string;
  user_id: string;
  quote_id: string;
  read: boolean;
  type: 'like' | 'comment';
  actor: User;
  created_at: string;
};
