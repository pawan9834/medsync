import { axiosInstance } from './api';

export const getProfile = async () => {
  try {
    const response = await axiosInstance.get('/patient/profile');

    return {
      success: true,
      data: response.data,
    };
  } catch (error: any) {
    return {
      success: false,
      message:
        error.response?.data?.error ||
        error.response?.data?.message ||
        'Failed to fetch profile',
    };
  }
};

export const updateProfile = async (data: any) => {
  try {
    const response = await axiosInstance.put('/patient/profile', data);

    return {
      success: true,
      data: response.data,
    };
  } catch (error: any) {
    return {
      success: false,
      message:
        error.response?.data?.error ||
        error.response?.data?.message ||
        'Failed to update profile',
    };
  }
};

export const getProfileCompletion = async () => {
  try {
    const response = await axiosInstance.get('/patient/profile-completion');

    return {
      success: true,
      data: response.data,
    };
  } catch (error: any) {
    return {
      success: false,
      message:
        error.response?.data?.error ||
        error.response?.data?.message ||
        'Failed to fetch profile completion',
    };
  }
};
