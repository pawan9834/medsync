import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Download, CheckSquare, Square } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export const DownloadReportsScreen = () => {
  const navigation = useNavigation<any>();
  
  const [selectedTypes, setSelectedTypes] = useState({
    lab: true,
    prescriptions: true,
    vaccinations: false,
    documents: false,
  });

  const toggleType = (key: keyof typeof selectedTypes) => {
    setSelectedTypes(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Export Data</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.contentContainer}>
          <Text style={styles.pageDescription}>
            Select the types of medical records you want to include in your consolidated PDF report.
          </Text>

          <View style={styles.selectionGroup}>
            
            <TouchableOpacity style={styles.checkboxRow} onPress={() => toggleType('lab')}>
              {selectedTypes.lab ? (
                <CheckSquare size={24} color="#059669" />
              ) : (
                <Square size={24} color="#9CA3AF" />
              )}
              <Text style={styles.checkboxText}>Lab Reports</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.checkboxRow} onPress={() => toggleType('prescriptions')}>
              {selectedTypes.prescriptions ? (
                <CheckSquare size={24} color="#059669" />
              ) : (
                <Square size={24} color="#9CA3AF" />
              )}
              <Text style={styles.checkboxText}>Prescriptions</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.checkboxRow} onPress={() => toggleType('vaccinations')}>
              {selectedTypes.vaccinations ? (
                <CheckSquare size={24} color="#059669" />
              ) : (
                <Square size={24} color="#9CA3AF" />
              )}
              <Text style={styles.checkboxText}>Vaccination History</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.checkboxRow} onPress={() => toggleType('documents')}>
              {selectedTypes.documents ? (
                <CheckSquare size={24} color="#059669" />
              ) : (
                <Square size={24} color="#9CA3AF" />
              )}
              <Text style={styles.checkboxText}>Uploaded Documents</Text>
            </TouchableOpacity>

          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.downloadButton}>
          <Download size={20} color="#FFFFFF" />
          <Text style={styles.downloadButtonText}>Generate PDF</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 24,
  },
  pageDescription: {
    fontSize: 16,
    color: '#4B5563',
    lineHeight: 24,
    marginBottom: 32,
  },
  selectionGroup: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  checkboxText: {
    fontSize: 16,
    color: '#1F2937',
    marginLeft: 12,
    fontWeight: '500',
  },
  footer: {
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  downloadButton: {
    backgroundColor: '#059669',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 16,
  },
  downloadButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
