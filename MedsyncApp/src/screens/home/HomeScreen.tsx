import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StatusBar, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import {
  Search, User, CalendarClock, Stethoscope,
  FileText, Pill, Clock, Activity, Weight, Ruler, ChevronRight, Bell
} from 'lucide-react-native';
import { styles } from './Dashboard.styles';

export const DashboardScreen = () => {
  const navigation = useNavigation<any>();

  const quickActions = [
    { id: 1, title: 'Book\nAppt', icon: CalendarClock, color: '#3B82F6', bgColor: '#EFF6FF' },
    { id: 2, title: 'Reports', icon: FileText, color: '#8B5CF6', bgColor: '#F5F3FF' },
    { id: 3, title: 'Pharmacy', icon: Pill, color: '#F59E0B', bgColor: '#FFFBEB' },
    { id: 4, title: 'Consult', icon: Stethoscope, color: '#EC4899', bgColor: '#FDF2F8' },
  ];

  const recentReports = [
    { id: 1, title: 'Blood Test', date: '12 Jun, 2026', icon: Activity, color: '#059669' },
    { id: 2, title: 'X-Ray Scan', date: '05 Jun, 2026', icon: FileText, color: '#059669' },
    { id: 3, title: 'MRI Scan', date: '28 May, 2026', icon: FileText, color: '#059669' },
  ];

  const healthSummary = [
    { id: 1, title: 'BMI', value: '22.5', status: 'Normal', icon: Activity },
    { id: 2, title: 'Weight', value: '70 kg', status: 'Maintained', icon: Weight },
    { id: 3, title: 'Height', value: '175 cm', status: '-', icon: Ruler },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollViewContent} showsVerticalScrollIndicator={false}>

        {/* Background decoration and Header */}
        <View>
          <View style={styles.headerBackground} />
          <View style={styles.header}>
            <View style={styles.headerTop}>
              <View>
                <Text style={styles.greeting}>Good Morning,</Text>
                <Text style={styles.userName}>Pawan</Text>
              </View>
              <View style={styles.headerActions}>
                <TouchableOpacity style={styles.notificationBtn}>
                  <Bell size={20} color="#FFFFFF" />
                  <View style={styles.notificationDot} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.avatarContainer} onPress={() => navigation.navigate('ProfileTab')}>
                  <User size={20} color="#059669" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Search */}
            <View style={styles.searchWrapper}>
              <Search size={20} color="#FFFFFF" opacity={0.7} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search doctors, specialties..."
                placeholderTextColor="rgba(255, 255, 255, 0.7)"
              />
            </View>
          </View>
        </View>

        {/* Upcoming Appointment - Fluid Card */}
        <View style={styles.appointmentSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Appointment</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.appointmentCard} activeOpacity={0.9}>
            <View style={styles.appointmentCardInner}>
              <View style={styles.doctorInfo}>
                <View style={styles.doctorAvatarWrapper}>
                  <User size={28} color="#FFFFFF" />
                </View>
                <View style={styles.doctorTextInfo}>
                  <Text style={styles.doctorName}>Dr. Sarah Jenkins</Text>
                  <Text style={styles.specialty}>Cardiologist</Text>
                </View>
              </View>

              <View style={styles.appointmentFooter}>
                <View style={styles.appointmentTimeContainer}>
                  <Clock size={16} color="#059669" />
                  <Text style={styles.timeText}>Today, 10:30 AM</Text>
                </View>
                <TouchableOpacity style={styles.joinButton}>
                  <Text style={styles.joinButtonText}>Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Quick Actions - Floating Icons */}
        <View style={styles.quickActionsContainer}>
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <TouchableOpacity key={action.id} style={styles.actionButton} activeOpacity={0.7}>
                <View style={[styles.actionIconWrapper, { backgroundColor: action.bgColor }]}>
                  <Icon size={28} color={action.color} />
                </View>
                <Text style={styles.actionText}>{action.title}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Health Summary - Soft Cards */}
        <View style={styles.sectionHeaderContainer}>
          <Text style={styles.sectionTitleDark}>Health Summary</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllTextDark}>Track</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
          {healthSummary.map((item) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity key={item.id} style={styles.healthCard} activeOpacity={0.7}>
                <View style={styles.healthCardHeader}>
                  <View style={styles.healthIconBox}>
                    <Icon size={16} color="#059669" />
                  </View>
                  <Text style={styles.healthStatus}>{item.status}</Text>
                </View>
                <Text style={styles.healthValue}>{item.value}</Text>
                <Text style={styles.healthTitle}>{item.title}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Recent Reports - Modern List */}
        <View style={styles.sectionHeaderContainer}>
          <Text style={styles.sectionTitleDark}>Recent Reports</Text>
          <TouchableOpacity>
            <ChevronRight size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        <View style={styles.reportsContainer}>
          {recentReports.map((report, index) => {
            const Icon = report.icon;
            return (
              <TouchableOpacity key={report.id} style={[styles.reportListItem, index === recentReports.length - 1 && { borderBottomWidth: 0 }]} activeOpacity={0.7}>
                <View style={styles.reportIconWrapper}>
                  <Icon size={20} color={report.color} />
                </View>
                <View style={styles.reportInfo}>
                  <Text style={styles.reportListTitle}>{report.title}</Text>
                  <Text style={styles.reportListDate}>{report.date}</Text>
                </View>
                <TouchableOpacity style={styles.downloadBtn}>
                  <Text style={styles.downloadBtnText}>View</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            );
          })}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};
