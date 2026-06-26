import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Clock, User } from 'lucide-react-native';
import { styles } from './Schedule.styles';

export const ScheduleScreen = () => {
  const [activeDate, setActiveDate] = useState(2);

  const dates = [
    { id: 1, day: 'Mon', number: '25' },
    { id: 2, day: 'Tue', number: '26' },
    { id: 3, day: 'Wed', number: '27' },
    { id: 4, day: 'Thu', number: '28' },
    { id: 5, day: 'Fri', number: '29' },
  ];

  const appointments = [
    { id: 1, time: '10:30 AM', patient: 'John Doe', type: 'Video Consult', status: 'pending' },
    { id: 2, time: '11:15 AM', patient: 'Alice Smith', type: 'In-person Consult', status: 'accepted' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Schedule</Text>
      </View>

      <View style={styles.calendarStrip}>
        {dates.map((date) => (
          <TouchableOpacity 
            key={date.id}
            style={[styles.dateCard, activeDate === date.id && styles.dateCardActive]}
            onPress={() => setActiveDate(date.id)}
            activeOpacity={0.7}
          >
            <Text style={[styles.dateDay, activeDate === date.id && styles.dateDayActive]}>{date.day}</Text>
            <Text style={[styles.dateNumber, activeDate === date.id && styles.dateNumberActive]}>{date.number}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {appointments.map((appt) => (
          <View key={appt.id} style={styles.appointmentCard}>
            <View style={styles.timeHeader}>
              <Clock size={16} color="#059669" />
              <Text style={styles.timeText}>{appt.time}</Text>
            </View>
            <View style={styles.patientInfo}>
              <View style={styles.avatar}>
                <User size={24} color="#059669" />
              </View>
              <View>
                <Text style={styles.patientName}>{appt.patient}</Text>
                <Text style={styles.consultType}>{appt.type}</Text>
              </View>
            </View>
            {appt.status === 'pending' && (
              <View style={styles.actionsRow}>
                <TouchableOpacity style={[styles.btn, styles.acceptBtn]}>
                  <Text style={styles.acceptBtnText}>Accept</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.btn, styles.rejectBtn]}>
                  <Text style={styles.rejectBtnText}>Reject</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};
