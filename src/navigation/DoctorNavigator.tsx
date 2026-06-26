import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DoctorDashboardScreen } from '../screens/doctor/Dashboard';

const Stack = createNativeStackNavigator();
export const DoctorNavigator = () => <Stack.Navigator><Stack.Screen name="DoctorDashboard" component={DoctorDashboardScreen} /></Stack.Navigator>;
