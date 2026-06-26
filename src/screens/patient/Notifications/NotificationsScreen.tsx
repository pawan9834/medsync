import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, Pill, FileText, Bell } from 'lucide-react-native';
import { styles } from './Notifications.styles';

export const NotificationsScreen = () => {

  const notifications = [
    { 
      id: 1, 
      type: 'appointment', 
      title: 'Appointment Reminder', 
      message: 'You have an upcoming appointment with Dr. Sarah Jenkins tomorrow at 10:30 AM.', 
      time: '2h ago',
      unread: true 
    },
    { 
      id: 2, 
      type: 'report', 
      title: 'New Lab Report', 
      message: 'Your Complete Blood Count report is now available to view and download.', 
      time: '5h ago',
      unread: true 
    },
    { 
      id: 3, 
      type: 'prescription', 
      title: 'Prescription Refill', 
      message: 'It is time to refill your Lisinopril 10mg prescription.', 
      time: '1d ago',
      unread: false 
    },
    { 
      id: 4, 
      type: 'system', 
      title: 'System Update', 
      message: 'MedSync will be undergoing scheduled maintenance on Sunday at 2:00 AM.', 
      time: '3d ago',
      unread: false 
    },
  ];

  const getIcon = (type: string) => {
    switch(type) {
      case 'appointment': return <Calendar size={24} color="#059669" />;
      case 'report': return <FileText size={24} color="#059669" />;
      case 'prescription': return <Pill size={24} color="#059669" />;
      default: return <Bell size={24} color="#059669" />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {notifications.map((notif) => (
          <TouchableOpacity 
            key={notif.id} 
            style={[styles.notificationItem, notif.unread && styles.unreadItem]}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              {getIcon(notif.type)}
            </View>
            <View style={styles.contentContainer}>
              <View style={styles.titleRow}>
                <Text style={styles.title}>{notif.title}</Text>
                <Text style={styles.time}>{notif.time}</Text>
              </View>
              <Text style={styles.message}>{notif.message}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};
