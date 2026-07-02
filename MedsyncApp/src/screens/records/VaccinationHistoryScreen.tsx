import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Shield, CheckCircle2 } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export const VaccinationHistoryScreen = () => {
  const navigation = useNavigation<any>();

  const vaccines = [
    { id: '1', name: 'COVID-19 Booster', date: '10 Jan 2026', hospital: 'Mount Sinai Hospital', status: 'Completed' },
    { id: '2', name: 'Influenza (Flu)', date: '15 Oct 2025', hospital: 'City Clinic', status: 'Completed' },
    { id: '3', name: 'Hepatitis B', date: '04 Mar 2024', hospital: 'General Hospital', status: 'Completed' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Vaccination History</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          <View style={styles.timelineLine} />
          {vaccines.map((item, index) => (
            <View key={item.id} style={styles.timelineItem}>
              <View style={styles.timelineDot}>
                <CheckCircle2 size={24} color="#10B981" />
              </View>
              <View style={styles.card}>
                <View style={styles.iconContainer}>
                  <Shield size={24} color="#10B981" />
                </View>
                <View style={styles.cardTextContainer}>
                  <Text style={styles.vaccineName}>{item.name}</Text>
                  <Text style={styles.hospitalName}>{item.hospital}</Text>
                  <Text style={styles.dateText}>{item.date}</Text>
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
    position: 'relative',
  },
  timelineLine: {
    position: 'absolute',
    left: 35,
    top: 24,
    bottom: 24,
    width: 2,
    backgroundColor: '#E5E7EB',
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  timelineDot: {
    width: 24,
    height: 24,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    marginRight: 16,
    marginTop: 16,
    zIndex: 1,
  },
  card: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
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
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#ECFDF5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardTextContainer: {
    flex: 1,
  },
  vaccineName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  hospitalName: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 12,
    color: '#6B7280',
  },
});
