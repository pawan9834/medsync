import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { MedicalRecordsScreen } from '../screens/records/MedicalRecordsScreen';
import { LabReportsScreen } from '../screens/records/LabReportsScreen';
import { PrescriptionsScreen } from '../screens/records/PrescriptionsScreen';
import { UploadedDocumentsScreen } from '../screens/records/UploadedDocumentsScreen';
import { VaccinationHistoryScreen } from '../screens/records/VaccinationHistoryScreen';
import { DownloadReportsScreen } from '../screens/records/DownloadReportsScreen';

const Stack = createNativeStackNavigator();

export const MedicalRecordsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MedicalRecordsMain" component={MedicalRecordsScreen} />
    <Stack.Screen name="LabReports" component={LabReportsScreen} />
    <Stack.Screen name="Prescriptions" component={PrescriptionsScreen} />
    <Stack.Screen name="UploadedDocuments" component={UploadedDocumentsScreen} />
    <Stack.Screen name="VaccinationHistory" component={VaccinationHistoryScreen} />
    <Stack.Screen name="DownloadReports" component={DownloadReportsScreen} />
  </Stack.Navigator>
);
