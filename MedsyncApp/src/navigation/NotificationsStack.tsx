import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { NotificationScreen } from '../screens/home/NotificationScreen';
import { AppointmentReminderScreen } from '../screens/notifications/AppointmentReminderScreen';
import { MedicineReminderScreen } from '../screens/notifications/MedicineReminderScreen';
import { LabReportReadyScreen } from '../screens/notifications/LabReportReadyScreen';
import { PaymentUpdatesScreen } from '../screens/notifications/PaymentUpdatesScreen';

const Stack = createNativeStackNavigator();

export const NotificationsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="NotificationsMain" component={NotificationScreen} />
    <Stack.Screen name="AppointmentReminder" component={AppointmentReminderScreen} />
    <Stack.Screen name="MedicineReminder" component={MedicineReminderScreen} />
    <Stack.Screen name="LabReportReady" component={LabReportReadyScreen} />
    <Stack.Screen name="PaymentUpdates" component={PaymentUpdatesScreen} />
  </Stack.Navigator>
);
