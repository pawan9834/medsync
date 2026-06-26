import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Home, FlaskConical, FileText, Bell, User } from 'lucide-react-native';
import { COLORS } from '../theme/colors';

import { LabDashboardScreen } from '../screens/lab/Dashboard/LabDashboardScreen';
import { RequestsScreen } from '../screens/lab/Requests/RequestsScreen';
import { LabReportsScreen } from '../screens/lab/Reports/LabReportsScreen';
import { LabNotificationsScreen } from '../screens/lab/Notifications/LabNotificationsScreen';
import { LabProfileScreen } from '../screens/lab/Profile/LabProfileScreen';

const Tab = createBottomTabNavigator();

export const LabTabNavigator = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          if (route.name === 'Home') return <Home size={size} color={color} />;
          if (route.name === 'Requests') return <FlaskConical size={size} color={color} />;
          if (route.name === 'Reports') return <FileText size={size} color={color} />;
          if (route.name === 'Notifications') return <Bell size={size} color={color} />;
          if (route.name === 'Profile') return <User size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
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
      <Tab.Screen name="Home" component={LabDashboardScreen} />
      <Tab.Screen name="Requests" component={RequestsScreen} />
      <Tab.Screen name="Reports" component={LabReportsScreen} />
      <Tab.Screen name="Notifications" component={LabNotificationsScreen} />
      <Tab.Screen name="Profile" component={LabProfileScreen} />
    </Tab.Navigator>
  );
};
