import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PharmacistDashboardScreen } from '../screens/pharmacist/Dashboard';

const Stack = createNativeStackNavigator();
export const PharmacistNavigator = () => <Stack.Navigator><Stack.Screen name="PharmacistDashboard" component={PharmacistDashboardScreen} /></Stack.Navigator>;
