import axios from 'axios';
import { ENDPOINTS } from '../constants/api';
import { getToken } from '../utils/storage';

export const axiosInstance = axios.create({
  baseURL: ENDPOINTS.BASE_URL,
  timeout: 10000,
});

axiosInstance.interceptors.request.use(
  async config => {
    const token = await getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  error => {
    return Promise.reject(error);
  },
);
