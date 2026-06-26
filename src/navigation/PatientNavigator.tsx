import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PatientDashboardScreen } from '../screens/patient/Dashboard';

const Stack = createNativeStackNavigator();
export const PatientNavigator = () => <Stack.Navigator><Stack.Screen name="PatientDashboard" component={PatientDashboardScreen} /></Stack.Navigator>;
