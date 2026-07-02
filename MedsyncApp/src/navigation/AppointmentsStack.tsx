import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AppointmentsScreen } from '../screens/appointments/AppointmentsScreen';
import { UpcomingAppointmentsScreen } from '../screens/appointments/UpcomingAppointmentsScreen';
import { PastAppointmentsScreen } from '../screens/appointments/PastAppointmentsScreen';
import { BookAppointmentScreen } from '../screens/appointments/BookAppointmentScreen';
import { DoctorDetailsScreen } from '../screens/appointments/DoctorDetailsScreen';
import { CancelAppointmentScreen } from '../screens/appointments/CancelAppointmentScreen';
import { RescheduleAppointmentScreen } from '../screens/appointments/RescheduleAppointmentScreen';

const Stack = createNativeStackNavigator();

export const AppointmentsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="AppointmentsMain" component={AppointmentsScreen} />
    <Stack.Screen name="UpcomingAppointments" component={UpcomingAppointmentsScreen} />
    <Stack.Screen name="PastAppointments" component={PastAppointmentsScreen} />
    <Stack.Screen name="BookAppointment" component={BookAppointmentScreen} />
    <Stack.Screen name="DoctorDetails" component={DoctorDetailsScreen} />
    <Stack.Screen name="CancelAppointment" component={CancelAppointmentScreen} />
    <Stack.Screen name="RescheduleAppointment" component={RescheduleAppointmentScreen} />
  </Stack.Navigator>
);
