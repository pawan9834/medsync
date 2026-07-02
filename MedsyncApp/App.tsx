import 'react-native-gesture-handler';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';

import { AuthProvider } from './src/context/AuthContext';

const toastConfig = {
  success: (props: any) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: '#059669', height: 'auto', paddingVertical: 12, marginTop: 66, width: '90%' }}
      text1Style={{
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1F2937'
      }}
      text2Style={{
        fontSize: 16,
        color: '#4B5563',
      }}
      text2NumberOfLines={2}
    />
  ),
  error: (props: any) => (
    <ErrorToast
      {...props}
      style={{ borderLeftColor: '#DC2626', height: 'auto', paddingVertical: 12, width: '90%' }}
      text1Style={{
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1F2937'
      }}
      text2Style={{
        fontSize: 16,
        color: '#4B5563',
      }}
      text2NumberOfLines={2}
    />
  ),
};

function AppContent() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar
          translucent
          backgroundColor="transparent"
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        />
        <RootNavigator />
        <Toast config={toastConfig} />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
