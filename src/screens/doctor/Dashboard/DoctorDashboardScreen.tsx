import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User } from 'lucide-react-native';
import { styles } from './DoctorDashboard.styles';

export const DoctorDashboardScreen = () => {
  const pendingConsultations = [
    { id: 1, name: 'John Doe', time: '10:30 AM', type: 'Video' },
    { id: 2, name: 'Alice Smith', time: '11:15 AM', type: 'In-person' },
    { id: 3, name: 'Robert Johnson', time: '01:00 PM', type: 'Video' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollViewContent} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning,</Text>
            <Text style={styles.userName}>Dr. Jenkins</Text>
          </View>
          <TouchableOpacity style={styles.avatarContainer}>
            <User size={24} color="#059669" />
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Today's Appointments</Text>
          </View>
          <View style={[styles.statCard, styles.statCardSecondary]}>
            <Text style={[styles.statValue, styles.statValueSec]}>1,402</Text>
            <Text style={[styles.statLabel, styles.statLabelSec]}>Total Patients</Text>
          </View>
        </View>

        {/* Pending Consultations */}
        <Text style={styles.sectionTitle}>Pending Consultations</Text>
        {pendingConsultations.map((consult) => (
          <View key={consult.id} style={styles.consultationCard}>
            <View style={styles.patientAvatar}>
              <User size={24} color="#059669" />
            </View>
            <View>
              <Text style={styles.patientName}>{consult.name}</Text>
              <Text style={styles.consultTime}>{consult.time} • {consult.type}</Text>
            </View>
            <TouchableOpacity style={styles.actionBtn}>
              <Text style={styles.actionBtnText}>Start</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};
