import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search } from 'lucide-react-native';
import { styles } from './Requests.styles';

export const RequestsScreen = () => {
  const requests = [
    { id: 1, patient: 'John Doe', test: 'Complete Blood Count', doctor: 'Dr. Jenkins', status: 'Pending', date: 'Today, 10:00 AM' },
    { id: 2, patient: 'Alice Smith', test: 'Lipid Panel', doctor: 'Dr. Chen', status: 'In Progress', date: 'Today, 09:15 AM' },
    { id: 3, patient: 'Robert Johnson', test: 'Urinalysis', doctor: 'Dr. Jenkins', status: 'Completed', date: 'Yesterday' },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Pending': return { bg: '#FEF3C7', text: '#D97706' }; // Amber
      case 'In Progress': return { bg: '#DBEAFE', text: '#2563EB' }; // Blue
      case 'Completed': return { bg: '#D1FAE5', text: '#059669' }; // Green
      default: return { bg: '#F3F4F6', text: '#6B7280' };
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Test Requests</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchWrapper}>
          <Search size={20} color="#9CA3AF" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by patient name..."
            placeholderTextColor="#9CA3AF"
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {requests.map((req) => {
          const colors = getStatusColor(req.status);
          return (
            <View key={req.id} style={styles.requestCard}>
              <View style={styles.requestHeader}>
                <View>
                  <Text style={styles.patientName}>{req.patient}</Text>
                  <Text style={styles.testName}>{req.test}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: colors.bg }]}>
                  <Text style={[styles.statusText, { color: colors.text }]}>{req.status}</Text>
                </View>
              </View>

              <View style={styles.detailsRow}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Requested By</Text>
                  <Text style={styles.detailValue}>{req.doctor}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Date</Text>
                  <Text style={styles.detailValue}>{req.date}</Text>
                </View>
              </View>

              {req.status !== 'Completed' && (
                <TouchableOpacity style={styles.actionBtn} activeOpacity={0.8}>
                  <Text style={styles.actionBtnText}>
                    {req.status === 'Pending' ? 'Start Test' : 'Mark as Completed'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};
