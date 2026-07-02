import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { EditProfileScreen } from '../screens/profile/EditProfileScreen';
import { MedicalInformationScreen } from '../screens/profile/MedicalInformationScreen';
import { EmergencyContactScreen } from '../screens/profile/EmergencyContactScreen';
import { InsuranceDetailsScreen } from '../screens/profile/InsuranceDetailsScreen';
import { ChangePasswordScreen } from '../screens/profile/ChangePasswordScreen';
import { SettingsScreen } from '../screens/profile/SettingsScreen';
import { HelpSupportScreen } from '../screens/profile/HelpSupportScreen';

const Stack = createNativeStackNavigator();

export const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MyProfile" component={ProfileScreen} />
    <Stack.Screen name="EditProfile" component={EditProfileScreen} />
    <Stack.Screen name="MedicalInformation" component={MedicalInformationScreen} />
    <Stack.Screen name="EmergencyContact" component={EmergencyContactScreen} />
    <Stack.Screen name="InsuranceDetails" component={InsuranceDetailsScreen} />
    <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
    <Stack.Screen name="Settings" component={SettingsScreen} />
    <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
  </Stack.Navigator>
);
