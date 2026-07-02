import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Activity, Heart, Droplet, Flame, Thermometer } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export const HealthSummaryScreen = () => {
  const navigation = useNavigation<any>();

  const stats = [
    { id: 1, title: 'Heart Rate', value: '72', unit: 'bpm', icon: Heart, color: '#EF4444' },
    { id: 2, title: 'Blood Pressure', value: '120/80', unit: 'mmHg', icon: Activity, color: '#3B82F6' },
    { id: 3, title: 'Blood Sugar', value: '95', unit: 'mg/dL', icon: Droplet, color: '#8B5CF6' },
    { id: 4, title: 'Calories', value: '1850', unit: 'kcal', icon: Flame, color: '#F59E0B' },
    { id: 5, title: 'Body Temp', value: '98.6', unit: '°F', icon: Thermometer, color: '#10B981' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Health Summary</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          
          <View style={styles.chartPlaceholder}>
            <Text style={styles.chartPlaceholderText}>Activity Chart Data</Text>
          </View>

          <View style={styles.statsGrid}>
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <View key={stat.id} style={styles.statCard}>
                  <View style={[styles.iconContainer, { backgroundColor: `${stat.color}15` }]}>
                    <Icon size={24} color={stat.color} />
                  </View>
                  <Text style={styles.statTitle}>{stat.title}</Text>
                  <Text style={styles.statValue}>
                    {stat.value} <Text style={styles.statUnit}>{stat.unit}</Text>
                  </Text>
                </View>
              )
            })}
          </View>
          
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
  chartPlaceholder: {
    height: 200,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  chartPlaceholderText: {
    color: '#9CA3AF',
    fontSize: 16,
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  statTitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  statUnit: {
    fontSize: 14,
    fontWeight: 'normal',
    color: '#9CA3AF',
  },
});
