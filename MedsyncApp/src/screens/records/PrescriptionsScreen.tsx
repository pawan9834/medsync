import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Pill, Clock } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export const PrescriptionsScreen = () => {
  const navigation = useNavigation<any>();

  const prescriptions = [
    { id: '1', medicine: 'Amoxicillin 500mg', instructions: '1 tablet after food', duration: '5 days', doctor: 'Dr. Sarah Jenkins', active: true },
    { id: '2', medicine: 'Paracetamol 650mg', instructions: '1 tablet if fever > 100°F', duration: 'As needed', doctor: 'Dr. Sarah Jenkins', active: true },
    { id: '3', medicine: 'Atorvastatin 20mg', instructions: '1 tablet at bedtime', duration: '30 days', doctor: 'Dr. Michael Chen', active: false },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Prescriptions</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          {prescriptions.map((item) => (
            <View key={item.id} style={[styles.card, !item.active && styles.cardInactive]}>
              <View style={styles.cardHeader}>
                <View style={[styles.iconContainer, !item.active && styles.iconContainerInactive]}>
                  <Pill size={24} color={item.active ? "#8B5CF6" : "#9CA3AF"} />
                </View>
                <View style={styles.cardTextContainer}>
                  <Text style={[styles.medicineName, !item.active && styles.textInactive]}>{item.medicine}</Text>
                  <Text style={styles.doctorName}>By {item.doctor}</Text>
                </View>
                {item.active ? (
                  <View style={styles.activeBadge}>
                    <Text style={styles.activeText}>Active</Text>
                  </View>
                ) : (
                  <View style={styles.inactiveBadge}>
                    <Text style={styles.inactiveText}>Past</Text>
                  </View>
                )}
              </View>

              <View style={styles.instructionBox}>
                <Text style={styles.instructionLabel}>Instructions:</Text>
                <Text style={styles.instructionValue}>{item.instructions}</Text>
                
                <View style={styles.durationRow}>
                  <Clock size={16} color="#6B7280" />
                  <Text style={styles.durationText}>{item.duration}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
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
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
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
  },
  contentContainer: {
    padding: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  cardInactive: {
    opacity: 0.7,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F5F3FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconContainerInactive: {
    backgroundColor: '#F3F4F6',
  },
  cardTextContainer: {
    flex: 1,
  },
  medicineName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  textInactive: {
    color: '#6B7280',
  },
  doctorName: {
    fontSize: 12,
    color: '#6B7280',
  },
  activeBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#059669',
  },
  inactiveBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  inactiveText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  instructionBox: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
  },
  instructionLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  instructionValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 12,
  },
  durationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  durationText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 6,
  },
});
