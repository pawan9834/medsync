import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, UserX, FileText, Bell } from 'lucide-react-native';
import { styles } from './DoctorNotifications.styles';

export const DoctorNotificationsScreen = () => {

  const notifications = [
    { 
      id: 1, 
      type: 'request', 
      title: 'New Appointment Request', 
      message: 'John Doe has requested a video consultation for tomorrow at 10:30 AM.', 
      time: '1h ago',
      unread: true 
    },
    { 
      id: 2, 
      type: 'cancel', 
      title: 'Appointment Cancelled', 
      message: 'Alice Smith has cancelled her in-person consultation scheduled for today.', 
      time: '3h ago',
      unread: true 
    },
    { 
      id: 3, 
      type: 'report', 
      title: 'Lab Report Ready', 
      message: 'The MRI scan results for patient Robert Johnson are now available to review.', 
      time: '5h ago',
      unread: false 
    },
    { 
      id: 4, 
      type: 'system', 
      title: 'System Update', 
      message: 'MedSync will undergo scheduled maintenance on Sunday at 2:00 AM.', 
      time: '1d ago',
      unread: false 
    },
  ];

  const getIcon = (type: string) => {
    switch(type) {
      case 'request': return <Calendar size={24} color="#059669" />;
      case 'cancel': return <UserX size={24} color="#059669" />;
      case 'report': return <FileText size={24} color="#059669" />;
      default: return <Bell size={24} color="#059669" />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Alerts</Text>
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
