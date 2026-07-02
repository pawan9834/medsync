import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { DashboardScreen } from '../screens/home/HomeScreen';
import { QuickActionsScreen } from '../screens/home/QuickActionsScreen';
import { HealthSummaryScreen } from '../screens/home/HealthSummaryScreen';
import { HealthTipsScreen } from '../screens/home/HealthTipsScreen';
import { EmergencySOSScreen } from '../screens/home/EmergencySOSScreen';
import { RecentlyVisitedDoctorsScreen } from '../screens/home/RecentlyVisitedDoctorsScreen';
import { UpcomingAppointmentsScreen } from '../screens/appointments/UpcomingAppointmentsScreen';

const Stack = createNativeStackNavigator();

export const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Dashboard" component={DashboardScreen} />
    <Stack.Screen name="UpcomingAppointments" component={UpcomingAppointmentsScreen} />
    <Stack.Screen name="QuickActions" component={QuickActionsScreen} />
    <Stack.Screen name="HealthSummary" component={HealthSummaryScreen} />
    <Stack.Screen name="HealthTips" component={HealthTipsScreen} />
    <Stack.Screen name="EmergencySOS" component={EmergencySOSScreen} />
    <Stack.Screen name="RecentlyVisitedDoctors" component={RecentlyVisitedDoctorsScreen} />
  </Stack.Navigator>
);
