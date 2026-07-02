import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Calendar, Clock } from 'lucide-react-native';
import { styles } from './Appointments.styles';

export const AppointmentsScreen = () => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  const upcomingAppointments = [
    { id: 1, doctor: 'Dr. Sarah Jenkins', specialty: 'Cardiologist', date: '26 Jun, 2026', time: '10:30 AM', status: 'Confirmed' },
    { id: 2, doctor: 'Dr. Michael Chen', specialty: 'Dermatologist', date: '02 Jul, 2026', time: '02:00 PM', status: 'Pending' },
  ];

  const pastAppointments = [
    { id: 3, doctor: 'Dr. Emily Carter', specialty: 'General Physician', date: '15 May, 2026', time: '09:00 AM', status: 'Completed' },
  ];

  const renderCard = (appt: any, isPast: boolean) => (
    <View key={appt.id} style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.doctorInfo}>
          <View style={styles.avatar}>
            <User size={24} color="#059669" />
          </View>
          <View>
            <Text style={styles.doctorName}>{appt.doctor}</Text>
            <Text style={styles.specialty}>{appt.specialty}</Text>
          </View>
        </View>
        <View style={[styles.statusBadge, isPast && { backgroundColor: '#F3F4F6' }]}>
          <Text style={[styles.statusText, isPast && { color: '#6B7280' }]}>{appt.status}</Text>
        </View>
      </View>

      <View style={styles.dateTimeRow}>
        <View style={styles.dateTimeItem}>
          <Calendar size={16} color="#9CA3AF" />
          <Text style={styles.dateTimeText}>{appt.date}</Text>
        </View>
        <View style={styles.dateTimeItem}>
          <Clock size={16} color="#9CA3AF" />
          <Text style={styles.dateTimeText}>{appt.time}</Text>
        </View>
      </View>

      {!isPast && (
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.actionButton, styles.rescheduleBtn]}>
            <Text style={styles.rescheduleText}>Reschedule</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.cancelBtn]}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Appointments</Text>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'upcoming' && styles.tabActive]}
            onPress={() => setActiveTab('upcoming')}
          >
            <Text style={[styles.tabText, activeTab === 'upcoming' && styles.tabTextActive]}>Upcoming</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'past' && styles.tabActive]}
            onPress={() => setActiveTab('past')}
          >
            <Text style={[styles.tabText, activeTab === 'past' && styles.tabTextActive]}>Past</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
          {activeTab === 'upcoming' 
            ? upcomingAppointments.map(appt => renderCard(appt, false))
            : pastAppointments.map(appt => renderCard(appt, true))}
        </ScrollView>

        <View style={styles.bookButtonContainer}>
          <TouchableOpacity style={styles.bookButton} activeOpacity={0.8}>
            <Text style={styles.bookButtonText}>Book Appointment</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};
