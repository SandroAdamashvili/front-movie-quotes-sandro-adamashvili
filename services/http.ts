import Router from 'next/router';
import { api } from './axios';

const getCSRF = () => api.get('/sanctum/csrf-cookie');

export const signup = async (data: {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}) => {
  await getCSRF();
  await api.post('/api/signup', data);
};

export const login = async (data: {
  email: string;
  password: string;
  remember: boolean;
}) => {
  await getCSRF();
  await api.post('/api/login', data);
};

export const logout = async () => {
  await api.post('/api/logout');
};

export const getUser = async () => {
  const response = await api.get('/api/user');
  return response.data;
};

export const verifyEmail = async (
  id: string,
  hash: string,
  expires: string,
  signature: string,
) => {
  const url = `/api/email/verify/${id}/${hash}`;
  return await api.get(url, {
    params: {
      expires,
      signature,
    },
  });
};

export const resendEmail = async () => {
  await api.post('/api/email/resend');
};

export const forgotPassword = async (data: { email: string }) => {
  await getCSRF();
  return await api.post('/api/forgot-password', data);
};

export const resetPassword = async (data: {
  email: string;
  token: string;
  password: string;
  password_confirmation: string;
}) => {
  await getCSRF();
  return await api.post('/api/reset-password', data);
};

export const validateResetLink = async (token: string, email: string) => {
  const res = await api.get('/api/reset-password/validate', {
    params: { token, email },
  });
  return res.data;
};

export const googleRedirect = async () => {
  const res = await api.get('/api/auth/google/redirect');
  return res.data.url;
};

export const googleCallback = async (code: string) => {
  await getCSRF();
  return api.post('/api/auth/google/callback', { code });
};

export const updateUser = async (data: FormData) => {
  await getCSRF();

  data.append('_method', 'PATCH');

  await api.post('/api/profile', data);
};

export const loadMessages = async (locale: string) => {
  const response = await api.get(`/api/translations/${locale}`);
  return response.data;
};

export const getMovies = async (locale: string, title?: string) => {
  const response = await api.get('/api/movies', {
    headers: {
      'X-Locale': locale,
    },
    params: title ? { 'filter[title]': title } : {},
  });
  return response.data;
};

export const getGenres = async () => {
  const response = await api.get('/api/genres');
  return response.data.genres;
};

export const addMovie = async (data: FormData) => {
  await getCSRF();
  await api.post('/api/movies', data);
};

export const getMovie = async (id: string, locale: string) => {
  try {
    const response = await api.get(`/api/movies/${id}`, {
      headers: {
        'X-Locale': locale,
      },
    });
    return response.data;
  } catch (e: any) {
    if (e.response.status === 403) Router.replace('/403');
  }
};

export const deleteMovie = async (id: string) => {
  await api.delete(`/api/movies/${id}`);
};

export const getMovieObj = async (id: string) => {
  const response = await api.get(`/api/movies/${id}/edit`);
  return response.data.movie;
};

export const updateMovie = async (id: string, data: FormData) => {
  data.append('_method', 'PATCH');

  await api.post(`/api/movies/${id}/edit`, data);
};

export const addQuote = async (data: FormData) => {
  await api.post('/api/quotes', data);
};

export const deleteQuote = async (id: string) => {
  await api.delete(`/api/quotes/${id}`);
};

export const viewQuote = async (id: string) => {
  const response = await api.get(`/api/quotes/${id}/view`);
  return response.data.quote;
};

export const updateQuote = async (id: string, data: FormData) => {
  data.append('_method', 'PATCH');

  await api.post(`/api/quotes/${id}/edit`, data);
};

export const likeQuote = async (id: string) => {
  await api.post(`/api/quotes/${id}/likes`);
};

export const commentOnQuote = async (id: string, data: { text: string }) => {
  await api.post(`/api/quotes/${id}/comments`, data);
};

export const getQuotes = async (
  locale: string,
  pageParam: number = 1,
  search = '',
) => {
  const response = await api.get('/api/quotes', {
    params: {
      page: pageParam,
      'filter[search]': search,
    },
    headers: {
      'X-Locale': locale,
    },
  });
  return response.data;
};

export const getNotifications = async (id: string) => {
  const response = await api.get(`/api/users/${id}/notifications`);
  return response.data;
};

export const readNotification = async (id: string) => {
  await api.patch(`/api/notifications/${id}/read`);
};

export const readAllNotifications = async () => {
  await api.patch(`/api/notifications/read-all`);
};

export const authorizeChannel = async (
  socketId: string,
  channelName: string,
) => {
  const response = await api.post('/api/broadcasting/auth', {
    socket_id: socketId,
    channel_name: channelName,
  });
  return response.data;
};
