import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Home, Users, Calendar, Bell, User } from 'lucide-react-native';

import { DoctorDashboardScreen } from '../screens/doctor/Dashboard/DoctorDashboardScreen';
import { PatientsScreen } from '../screens/doctor/Patients/PatientsScreen';
import { ScheduleScreen } from '../screens/doctor/Schedule/ScheduleScreen';
import { DoctorNotificationsScreen } from '../screens/doctor/Notifications/DoctorNotificationsScreen';
import { DoctorProfileScreen } from '../screens/doctor/Profile/DoctorProfileScreen';

const Tab = createBottomTabNavigator();

export const DoctorTabNavigator = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          if (route.name === 'Home') return <Home size={size} color={color} />;
          if (route.name === 'Patients') return <Users size={size} color={color} />;
          if (route.name === 'Schedule') return <Calendar size={size} color={color} />;
          if (route.name === 'Notifications') return <Bell size={size} color={color} />;
          if (route.name === 'Profile') return <User size={size} color={color} />;
        },
        tabBarActiveTintColor: '#059669',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5E7EB',
          paddingBottom: Math.max(insets.bottom, 8),
          paddingTop: 8,
          height: 60 + insets.bottom,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      })}
    >
      <Tab.Screen name="Home" component={DoctorDashboardScreen} />
      <Tab.Screen name="Patients" component={PatientsScreen} />
      <Tab.Screen name="Schedule" component={ScheduleScreen} />
      <Tab.Screen name="Notifications" component={DoctorNotificationsScreen} />
      <Tab.Screen name="Profile" component={DoctorProfileScreen} />
    </Tab.Navigator>
  );
};
