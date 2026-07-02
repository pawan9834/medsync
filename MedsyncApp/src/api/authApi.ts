import { axiosInstance } from '../services/api';
export const login = async (credentials: any) => {
  const response = await axiosInstance.post('/login', credentials);
  return response.data;
};
