import axios from 'axios';
import { ENDPOINTS } from '../../constants/endpoints';

export const axiosInstance = axios.create({
  baseURL: ENDPOINTS.BASE_URL,
  timeout: 10000,
});
