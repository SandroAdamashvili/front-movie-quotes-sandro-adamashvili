import { api } from './axios';

const getCSRF = () => api.get('/sanctum/csrf-cookie');

export const register = async (data: {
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
