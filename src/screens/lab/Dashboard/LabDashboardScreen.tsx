import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Activity, CheckCircle, Clock } from 'lucide-react-native';
import { styles } from './LabDashboard.styles';

export const LabDashboardScreen = () => {
  const recentActivity = [
    { id: 1, title: 'Sample Collected: John Doe', time: '10 mins ago', type: 'collection' },
    { id: 2, title: 'Report Generated: Lipid Panel', time: '45 mins ago', type: 'report' },
    { id: 3, title: 'Test Started: Complete Blood Count', time: '1 hr ago', type: 'test' },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'collection': return <User size={24} color="#059669" />;
      case 'report': return <CheckCircle size={24} color="#059669" />;
      default: return <Activity size={24} color="#059669" />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollViewContent} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning,</Text>
            <Text style={styles.userName}>Tech. Williams</Text>
          </View>
          <TouchableOpacity style={styles.avatarContainer}>
            <User size={24} color="#059669" />
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, styles.statPrimary]}>
            <Text style={styles.statValuePrimary}>42</Text>
            <Text style={styles.statLabelPrimary}>Total Tests Today</Text>
          </View>
          <View style={[styles.statCard, styles.statSecondary]}>
            <Text style={styles.statValueSec}>12</Text>
            <Text style={styles.statLabelSec}>Pending</Text>
          </View>
          <View style={[styles.statCard, styles.statSecondary]}>
            <Text style={styles.statValueSec}>30</Text>
            <Text style={styles.statLabelSec}>Completed</Text>
          </View>
        </View>

        {/* Recent Activities */}
        <Text style={styles.sectionTitle}>Recent Activities</Text>
        {recentActivity.map((activity) => (
          <View key={activity.id} style={styles.activityCard}>
            <View style={styles.iconContainer}>
              {getIcon(activity.type)}
            </View>
            <View style={styles.activityInfo}>
              <Text style={styles.activityTitle}>{activity.title}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                <Clock size={12} color="#6B7280" />
                <Text style={[styles.activityTime, { marginLeft: 4 }]}>{activity.time}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};
