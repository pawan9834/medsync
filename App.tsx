
import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from './src/screens/auth/Login/LoginScreen';
import { OtpScreen } from './src/screens/auth/Otp/OtpScreen';
import { ForgotPasswordScreen } from './src/screens/auth/ForgotPassword/ForgotPasswordScreen';
import { ResetPasswordScreen } from './src/screens/auth/ResetPassword/ResetPasswordScreen';
import { MainTabNavigator } from './src/navigation/MainTabNavigator';
import { DoctorTabNavigator } from './src/navigation/DoctorTabNavigator';
import { LabTabNavigator } from './src/navigation/LabTabNavigator';

import { StatusBar, useColorScheme } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

const Stack = createNativeStackNavigator();

function AppContent() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          <Stack.Screen name="Otp" component={OtpScreen} />
          <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
          <Stack.Screen name="MainTabs" component={MainTabNavigator} />
          <Stack.Screen name="DoctorTabs" component={DoctorTabNavigator} />
          <Stack.Screen name="LabTabs" component={LabTabNavigator} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

export default App;
