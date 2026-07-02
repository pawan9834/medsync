import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, AlertTriangle } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export const CancelAppointmentScreen = () => {
  const navigation = useNavigation<any>();
  const [selectedReason, setSelectedReason] = useState<string | null>(null);

  const reasons = [
    'I have a scheduling conflict',
    'I am feeling better',
    'I found another doctor',
    'Cost / Financial reasons',
    'Other'
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cancel Appointment</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.alertCard}>
          <AlertTriangle size={32} color="#DC2626" />
          <Text style={styles.alertTitle}>Are you sure?</Text>
          <Text style={styles.alertText}>
            You are about to cancel your appointment with Dr. Sarah Jenkins on 12 Jun at 10:30 AM. 
            This action cannot be undone.
          </Text>
        </View>

        <View style={styles.reasonsContainer}>
          <Text style={styles.reasonsTitle}>Reason for cancellation</Text>
          {reasons.map((reason, index) => (
            <TouchableOpacity 
              key={index}
              style={[styles.reasonOption, selectedReason === reason && styles.reasonOptionActive]}
              onPress={() => setSelectedReason(reason)}
            >
              <View style={[styles.radioCircle, selectedReason === reason && styles.radioCircleActive]}>
                {selectedReason === reason && <View style={styles.radioInner} />}
              </View>
              <Text style={styles.reasonText}>{reason}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelButtonText}>Keep Appointment</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.confirmButton, !selectedReason && styles.confirmButtonDisabled]}
          disabled={!selectedReason}
          onPress={() => {
            // Cancel API call
            navigation.navigate('Appointments');
          }}
        >
          <Text style={styles.confirmButtonText}>Yes, Cancel</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#F3F4F6',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  scrollView: {
    flex: 1,
    padding: 24,
  },
  alertCard: {
    backgroundColor: '#FEF2F2',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#FCA5A5',
  },
  alertTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#991B1B',
    marginTop: 16,
    marginBottom: 8,
  },
  alertText: {
    fontSize: 14,
    color: '#B91C1C',
    textAlign: 'center',
    lineHeight: 22,
  },
  reasonsContainer: {
    marginBottom: 40,
  },
  reasonsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  reasonOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  reasonOptionActive: {
    backgroundColor: 'rgba(5, 150, 105, 0.05)',
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircleActive: {
    borderColor: '#059669',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#059669',
  },
  reasonText: {
    fontSize: 16,
    color: '#4B5563',
  },
  footer: {
    padding: 24,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#E5E7EB',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 12,
  },
  cancelButtonText: {
    color: '#4B5563',
    fontSize: 16,
    fontWeight: 'bold',
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#DC2626',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmButtonDisabled: {
    opacity: 0.5,
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
