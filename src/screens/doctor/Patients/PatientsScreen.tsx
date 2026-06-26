import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, User, ChevronRight } from 'lucide-react-native';
import { styles } from './Patients.styles';

export const PatientsScreen = () => {
  const patients = [
    { id: 1, name: 'John Doe', age: 45, gender: 'Male', lastVisit: '10 Jun, 2026' },
    { id: 2, name: 'Alice Smith', age: 32, gender: 'Female', lastVisit: '12 May, 2026' },
    { id: 3, name: 'Robert Johnson', age: 58, gender: 'Male', lastVisit: '01 Apr, 2026' },
    { id: 4, name: 'Emma Wilson', age: 29, gender: 'Female', lastVisit: '20 Mar, 2026' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Patients</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchWrapper}>
          <Search size={20} color="#9CA3AF" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search patients by name or ID..."
            placeholderTextColor="#9CA3AF"
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {patients.map((patient) => (
          <TouchableOpacity key={patient.id} style={styles.patientCard} activeOpacity={0.7}>
            <View style={styles.patientAvatar}>
              <User size={24} color="#059669" />
            </View>
            <View style={styles.patientInfo}>
              <Text style={styles.patientName}>{patient.name}</Text>
              <Text style={styles.patientMeta}>{patient.age} yrs • {patient.gender}</Text>
              <Text style={styles.lastVisit}>Last visit: {patient.lastVisit}</Text>
            </View>
            <ChevronRight size={20} color="#9CA3AF" />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};
