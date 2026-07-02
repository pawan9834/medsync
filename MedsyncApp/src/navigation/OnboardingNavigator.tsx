import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OnboardingPersonalInfo } from '../screens/onboarding/OnboardingPersonalInfo';
import { OnboardingMedicalInfo } from '../screens/onboarding/OnboardingMedicalInfo';
import { OnboardingEmergencyContact } from '../screens/onboarding/OnboardingEmergencyContact';


const Stack = createNativeStackNavigator();

export const OnboardingNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="OnboardingPersonalInfo" component={OnboardingPersonalInfo} />
    <Stack.Screen name="OnboardingMedicalInfo" component={OnboardingMedicalInfo} />
    <Stack.Screen name="OnboardingEmergencyContact" component={OnboardingEmergencyContact} />
  </Stack.Navigator>
);
