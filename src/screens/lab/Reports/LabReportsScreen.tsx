import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FileText, Download, Share2, UploadCloud, Edit3 } from 'lucide-react-native';
import { styles } from './LabReports.styles';

export const LabReportsScreen = () => {
  const reports = [
    { id: 1, title: 'Complete Blood Count', patient: 'John Doe', date: '12 Jun, 2026' },
    { id: 2, title: 'Lipid Panel', patient: 'Alice Smith', date: '10 May, 2026' },
    { id: 3, title: 'Chest X-Ray', patient: 'Robert Johnson', date: '05 Jun, 2026' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Manage Reports</Text>
      </View>

      <TouchableOpacity style={styles.uploadBtn} activeOpacity={0.8}>
        <UploadCloud size={24} color="#059669" />
        <Text style={styles.uploadBtnText}>Upload New Report</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {reports.map((rep) => (
          <View key={rep.id} style={styles.reportCard}>
            <View style={styles.iconContainer}>
              <FileText size={24} color="#059669" />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.reportTitle}>{rep.title}</Text>
              <Text style={styles.patientName}>Patient: {rep.patient}</Text>
              <Text style={styles.reportDate}>{rep.date}</Text>
            </View>
            <View style={styles.actionContainer}>
              <TouchableOpacity style={styles.iconButton}>
                <Edit3 size={18} color="#6B7280" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <Download size={18} color="#6B7280" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <Share2 size={18} color="#6B7280" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};
