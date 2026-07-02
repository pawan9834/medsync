import { axiosInstance } from './api';

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    phone: string;
}

export const login = async (data: LoginRequest) => {
    try {
        const response = await axiosInstance.post('/login', data);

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
                'Login failed',
        };
    }
};

export const register = async (data: RegisterRequest) => {
    try {
        const response = await axiosInstance.post('/register', data);

        return {
            success: true,
            data: response.data,
        };
    } catch (error: any) {
        console.error('Registration API Error:', error, error.response?.data);
        return {
            success: false,
            message:
                error.response?.data?.error ||
                error.response?.data?.message ||
                'Registration failed',
        };
    }
};

export const forgotPassword = async (email: string) => {
  try {
    const response = await axiosInstance.post('/forgot-password', {
      email,
    });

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
        'Failed to send OTP',
    };
  }
};

export const verifyResetOTP = async (data: VerifyOTPRequest) => {
  try {
    const response = await axiosInstance.post('/verify-reset-otp', data);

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
        'OTP Verification failed',
    };
  }
};

export interface VerifyOTPRequest {
    email: string;
    otp: string;
}

export const verifyOTP = async (data: VerifyOTPRequest) => {
    try {
        const response = await axiosInstance.post('/verify-otp', data);

        return {
            success: true,
            data: response.data,
        };
    } catch (error: any) {
        console.error('Verify OTP API Error:', error, error.response?.data);
        return {
            success: false,
            message:
                error.response?.data?.error ||
                error.response?.data?.message ||
                'OTP Verification failed',
        };
    }
};

export interface ResetPasswordRequest {
  email: string;
  otp: string;
  new_password: string;
}

export const resetPassword = async (data: ResetPasswordRequest) => {
  try {
    const response = await axiosInstance.post('/reset-password', data);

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
        'Failed to reset password',
    };
  }
};