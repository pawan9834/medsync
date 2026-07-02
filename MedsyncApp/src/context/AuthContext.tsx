import React, { createContext, useState, useEffect } from 'react';
import { getToken, getUser, clearStorage } from '../utils/storage';
import { getProfile, getProfileCompletion } from '../services/profileService';

export interface AuthContextType {
  isAuthenticated: boolean;
  setIsAuthenticated: (value: boolean) => void;
  isProfileComplete: boolean;
  setIsProfileComplete: (value: boolean) => void;
  user?: any;
  token?: any;
  isLoading: boolean;
  logout: () => Promise<void>;
  checkProfileCompletion: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: any) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isProfileComplete, setIsProfileComplete] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkProfileCompletion = async () => {
    try {
      const response = await getProfileCompletion();
      if (response.success && response.data) {
        // Check if profile completion is 100%
        if (response.data.profile_completion === 100) {
          setIsProfileComplete(true);
        } else {
          setIsProfileComplete(false);
        }
      } else {
        setIsProfileComplete(false);
      }
    } catch (error) {
      console.error('Failed to check profile completion', error);
      setIsProfileComplete(false);
    }
  };

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const storedToken = await getToken();
        const storedUser = await getUser();
        
        if (storedToken) {
          setToken(storedToken);
          setUser(storedUser);
          setIsAuthenticated(true);
          await checkProfileCompletion();
        }
      } catch (error) {
        console.error('Failed to restore auth state', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [isAuthenticated]); // Rerun check if authentication state changes

  const logout = async () => {
    try {
      await clearStorage();
      setIsAuthenticated(false);
      setIsProfileComplete(false);
      setToken(null);
      setUser(null);
    } catch (error) {
      console.error('Failed to logout', error);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated, setIsAuthenticated, 
      isProfileComplete, setIsProfileComplete, 
      user, token, isLoading, logout, checkProfileCompletion 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
