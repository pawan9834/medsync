import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, CalendarClock, Pill, FileText, CheckCircle2 } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export const NotificationScreen = () => {
  const navigation = useNavigation<any>();

  const notifications = [
    { id: 1, title: 'Appointment Reminder', description: 'You have an appointment with Dr. Sarah Jenkins today at 10:30 AM.', time: '10m ago', icon: CalendarClock, color: '#3B82F6', isRead: false },
    { id: 2, title: 'Medicine Reminder', description: 'Time to take your Amoxicillin 500mg.', time: '1h ago', icon: Pill, color: '#8B5CF6', isRead: false },
    { id: 3, title: 'Lab Report Ready', description: 'Your Complete Blood Count report is now available.', time: 'Yesterday', icon: FileText, color: '#10B981', isRead: true },
    { id: 4, title: 'Payment Successful', description: 'Your payment of $150.00 was successful.', time: 'Yesterday', icon: CheckCircle2, color: '#F59E0B', isRead: true },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity>
          <Text style={styles.markAllRead}>Mark all read</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          
          {notifications.map((notif) => {
            const Icon = notif.icon;
            return (
              <TouchableOpacity key={notif.id} style={[styles.notificationCard, !notif.isRead && styles.unreadCard]} activeOpacity={0.7}>
                <View style={[styles.iconContainer, { backgroundColor: `${notif.color}15` }]}>
                  <Icon size={24} color={notif.color} />
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.notificationTitle}>{notif.title}</Text>
                  <Text style={styles.notificationDesc}>{notif.description}</Text>
                  <Text style={styles.notificationTime}>{notif.time}</Text>
                </View>
                {!notif.isRead && <View style={styles.unreadDot} />}
              </TouchableOpacity>
            )
          })}
          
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
  markAllRead: {
    fontSize: 14,
    color: '#059669',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  unreadCard: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#D1FAE5',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  notificationDesc: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 8,
  },
  notificationTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10B981',
    marginTop: 6,
  },
});
