import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthNavigator } from './AuthNavigator';
import { PatientNavigator } from './PatientNavigator';
import { useAuth } from '../hooks/useAuth';

export const RootNavigator = () => {
  const { isAuthenticated } = useAuth();
  return (
    <NavigationContainer>
      {isAuthenticated ? <PatientNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};
