import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Search, User, CalendarClock, Stethoscope,
  FileText, Pill, Clock, Activity, Weight, Ruler
} from 'lucide-react-native';
import { styles } from './Dashboard.styles';

export const DashboardScreen = () => {
  const quickActions = [
    { id: 1, title: 'Book\nAppointment', icon: CalendarClock },
    { id: 2, title: 'View\nReports', icon: FileText },
    { id: 3, title: 'View\nPrescription', icon: Pill },
    { id: 4, title: 'Consult\nDoctor', icon: Stethoscope },
  ];

  const recentReports = [
    { id: 1, title: 'Blood Test', date: '12 Jun, 2026', icon: Activity },
    { id: 2, title: 'X-Ray Scan', date: '05 Jun, 2026', icon: FileText },
    { id: 3, title: 'MRI Scan', date: '28 May, 2026', icon: FileText },
  ];

  const recentPrescriptions = [
    { id: 1, title: 'Amoxicillin 500mg', date: '10 Jun, 2026', icon: Pill },
    { id: 2, title: 'Lisinopril 10mg', date: '01 Jun, 2026', icon: Pill },
  ];

  const healthSummary = [
    { id: 1, title: 'BMI', value: '22.5', status: 'Normal', icon: Activity },
    { id: 2, title: 'Weight', value: '70 kg', status: 'Maintained', icon: Weight },
    { id: 3, title: 'Height', value: '175 cm', status: '-', icon: Ruler },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollViewContent} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello,</Text>
            <Text style={styles.userName}>Pawan</Text>
          </View>
          <TouchableOpacity style={styles.avatarContainer}>
            <User size={24} color="#059669" />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <View style={styles.searchWrapper}>
            <Search size={20} color="#9CA3AF" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search Doctor, Specialties..."
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        {/* Upcoming Appointment */}
        <Text style={styles.sectionTitle}>Upcoming Appointment</Text>
        <TouchableOpacity style={styles.appointmentCard} activeOpacity={0.9}>
          <View style={styles.appointmentHeader}>
            <View style={styles.appointmentBadge}>
              <Text style={styles.appointmentBadgeText}>Confirmed</Text>
            </View>
          </View>
          <View style={styles.doctorInfo}>
            <View style={styles.doctorAvatar}>
              <User size={24} color="#059669" />
            </View>
            <View>
              <Text style={styles.doctorName}>Dr. Sarah Jenkins</Text>
              <Text style={styles.specialty}>Cardiologist</Text>
            </View>
          </View>
          <View style={styles.appointmentTimeContainer}>
            <Clock size={16} color="#FFFFFF" />
            <Text style={styles.timeText}>Today, 10:30 AM</Text>
          </View>
        </TouchableOpacity>

        {/* Health Summary */}
        <Text style={styles.sectionTitle}>Health Summary</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
          {healthSummary.map((item) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity key={item.id} style={styles.reportCard} activeOpacity={0.7}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                  <Icon size={16} color="#9CA3AF" style={{ marginRight: 8 }} />
                  <Text style={[styles.reportTitle, { marginBottom: 0 }]}>{item.title}</Text>
                </View>
                <Text style={styles.healthValue}>{item.value}</Text>
                <Text style={styles.healthStatus}>{item.status}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsContainer}>
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <TouchableOpacity key={action.id} style={styles.actionButton} activeOpacity={0.7}>
                <View style={styles.actionCard}>
                  <View style={styles.actionIconContainer}>
                    <Icon size={24} color="#059669" />
                  </View>
                  <Text style={styles.actionText}>{action.title}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Recent Reports */}
        <Text style={styles.sectionTitle}>Recent Reports</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
          {recentReports.map((report) => {
            const Icon = report.icon;
            return (
              <TouchableOpacity key={report.id} style={styles.reportCard} activeOpacity={0.7}>
                <Icon size={24} color="#059669" style={styles.reportIcon} />
                <Text style={styles.reportTitle}>{report.title}</Text>
                <Text style={styles.reportDate}>{report.date}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Recent Prescriptions */}
        <Text style={styles.sectionTitle}>Recent Prescriptions</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
          {recentPrescriptions.map((prescription) => {
            const Icon = prescription.icon;
            return (
              <TouchableOpacity key={prescription.id} style={styles.reportCard} activeOpacity={0.7}>
                <Icon size={24} color="#059669" style={styles.reportIcon} />
                <Text style={styles.reportTitle}>{prescription.title}</Text>
                <Text style={styles.reportDate}>{prescription.date}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
};
