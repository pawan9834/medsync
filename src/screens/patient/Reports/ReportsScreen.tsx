import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FileText, Download, Share2, Activity } from 'lucide-react-native';
import { styles } from './Reports.styles';

export const ReportsScreen = () => {
  const [activeTab, setActiveTab] = useState<'lab' | 'diagnostic'>('lab');

  const labReports = [
    { id: 1, title: 'Complete Blood Count', date: '12 Jun, 2026', doctor: 'Dr. Sarah Jenkins' },
    { id: 2, title: 'Lipid Panel', date: '10 May, 2026', doctor: 'Dr. Michael Chen' },
  ];

  const diagnosticReports = [
    { id: 3, title: 'Chest X-Ray', date: '05 Jun, 2026', doctor: 'Dr. Emily Carter' },
    { id: 4, title: 'MRI Scan', date: '28 May, 2026', doctor: 'Dr. Sarah Jenkins' },
  ];

  const renderCard = (report: any, isDiagnostic: boolean) => (
    <View key={report.id} style={styles.card}>
      <View style={styles.iconContainer}>
        {isDiagnostic ? <Activity size={24} color="#059669" /> : <FileText size={24} color="#059669" />}
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.reportTitle}>{report.title}</Text>
        <Text style={styles.reportDate}>{report.date}</Text>
        <Text style={styles.reportDoctor}>{report.doctor}</Text>
      </View>
      <View style={styles.actionContainer}>
        <TouchableOpacity style={styles.iconButton}>
          <Download size={18} color="#6B7280" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Share2 size={18} color="#6B7280" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Medical Reports</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'lab' && styles.tabActive]}
          onPress={() => setActiveTab('lab')}
        >
          <Text style={[styles.tabText, activeTab === 'lab' && styles.tabTextActive]}>Lab Reports</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'diagnostic' && styles.tabActive]}
          onPress={() => setActiveTab('diagnostic')}
        >
          <Text style={[styles.tabText, activeTab === 'diagnostic' && styles.tabTextActive]}>Diagnostic</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {activeTab === 'lab' 
          ? labReports.map(rep => renderCard(rep, false))
          : diagnosticReports.map(rep => renderCard(rep, true))}
      </ScrollView>
    </SafeAreaView>
  );
};
