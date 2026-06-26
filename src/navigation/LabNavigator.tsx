import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LabDashboardScreen } from '../screens/lab/Dashboard';

const Stack = createNativeStackNavigator();
export const LabNavigator = () => <Stack.Navigator><Stack.Screen name="LabDashboard" component={LabDashboardScreen} /></Stack.Navigator>;
