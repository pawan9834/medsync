import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FileText, Pill, Shield, UploadCloud, Download, ChevronRight } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export const MedicalRecordsScreen = () => {
  const navigation = useNavigation<any>();

  const records = [
    { id: 1, title: 'Lab Reports', subtitle: 'Blood tests, X-Rays, MRI', icon: FileText, route: 'LabReports', color: '#3B82F6', bgColor: '#EFF6FF' },
    { id: 2, title: 'Prescriptions', subtitle: 'Active & Past Medicines', icon: Pill, route: 'Prescriptions', color: '#8B5CF6', bgColor: '#F5F3FF' },
    { id: 3, title: 'Vaccination History', subtitle: 'Covid-19, Flu, Hepatitis', icon: Shield, route: 'VaccinationHistory', color: '#10B981', bgColor: '#ECFDF5' },
    { id: 4, title: 'Uploaded Documents', subtitle: 'Your scanned records', icon: UploadCloud, route: 'UploadedDocuments', color: '#F59E0B', bgColor: '#FFFBEB' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Medical Records</Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          
          {/* Main Grid */}
          <View style={styles.gridContainer}>
            {records.map((item) => {
              const Icon = item.icon;
              return (
                <TouchableOpacity 
                  key={item.id}
                  style={styles.recordCard}
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate(item.route)}
                >
                  <View style={[styles.iconContainer, { backgroundColor: item.bgColor }]}>
                    <Icon size={24} color={item.color} />
                  </View>
                  <View style={styles.cardTextContainer}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
                  </View>
                  <ChevronRight size={20} color="#9CA3AF" />
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Download Section */}
          <TouchableOpacity 
            style={styles.downloadCard}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('DownloadReports')}
          >
            <View style={styles.downloadIconContainer}>
              <Download size={24} color="#FFFFFF" />
            </View>
            <View style={styles.cardTextContainer}>
              <Text style={styles.downloadTitle}>Download All Reports</Text>
              <Text style={styles.downloadSubtitle}>Get a PDF summary of your records</Text>
            </View>
          </TouchableOpacity>

        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#059669', // Match header
  },
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: '#059669',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  gridContainer: {
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  recordCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardTextContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  downloadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#059669',
    marginHorizontal: 24,
    borderRadius: 16,
    padding: 20,
    marginTop: 8,
    marginBottom: 40,
    ...Platform.select({
      ios: {
        shadowColor: '#059669',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  downloadIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  downloadTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  downloadSubtitle: {
    fontSize: 12,
    color: '#D1FAE5',
  },
});
