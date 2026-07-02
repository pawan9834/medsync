import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, CalendarClock, FileText, Pill, Stethoscope, Video, Truck, Activity, MessageSquare } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export const QuickActionsScreen = () => {
  const navigation = useNavigation<any>();

  const actions = [
    { id: 1, title: 'Book Appointment', icon: CalendarClock, color: '#3B82F6' },
    { id: 2, title: 'View Reports', icon: FileText, color: '#10B981' },
    { id: 3, title: 'My Prescriptions', icon: Pill, color: '#8B5CF6' },
    { id: 4, title: 'Consult Doctor', icon: Stethoscope, color: '#F59E0B' },
    { id: 5, title: 'Video Consult', icon: Video, color: '#EC4899' },
    { id: 6, title: 'Order Medicines', icon: Truck, color: '#14B8A6' },
    { id: 7, title: 'Track Health', icon: Activity, color: '#F43F5E' },
    { id: 8, title: 'Ask AI Assistant', icon: MessageSquare, color: '#6366F1' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Quick Actions</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          <Text style={styles.subtitle}>What would you like to do today?</Text>
          
          <View style={styles.grid}>
            {actions.map((action) => {
              const Icon = action.icon;
              return (
                <TouchableOpacity key={action.id} style={styles.actionCard} activeOpacity={0.7}>
                  <View style={[styles.iconContainer, { backgroundColor: `${action.color}15` }]}>
                    <Icon size={32} color={action.color} />
                  </View>
                  <Text style={styles.actionTitle}>{action.title}</Text>
                </TouchableOpacity>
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
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 24,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
  },
});
