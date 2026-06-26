import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Activity, AlertTriangle, FileText, Bell } from 'lucide-react-native';
import { styles } from './LabNotifications.styles';

export const LabNotificationsScreen = () => {

  const notifications = [
    { 
      id: 1, 
      type: 'request', 
      title: 'New Test Request', 
      message: 'Dr. Jenkins has requested a Lipid Panel for patient Alice Smith.', 
      time: '10 mins ago',
      unread: true 
    },
    { 
      id: 2, 
      type: 'urgent', 
      title: 'Urgent Sample Alert', 
      message: 'Blood sample for John Doe needs immediate processing.', 
      time: '1h ago',
      unread: true 
    },
    { 
      id: 3, 
      type: 'report', 
      title: 'Upload Confirmation', 
      message: 'Chest X-Ray report for Robert Johnson was successfully uploaded.', 
      time: '3h ago',
      unread: false 
    },
    { 
      id: 4, 
      type: 'system', 
      title: 'System Maintenance', 
      message: 'The laboratory portal will be down for 30 minutes tonight at 2:00 AM.', 
      time: '1d ago',
      unread: false 
    },
  ];

  const getIcon = (type: string) => {
    switch(type) {
      case 'request': return <Activity size={24} color="#059669" />;
      case 'urgent': return <AlertTriangle size={24} color="#EF4444" />; // Red for urgent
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
            <View style={[styles.iconContainer, notif.type === 'urgent' && { backgroundColor: '#FEE2E2' }]}>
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
