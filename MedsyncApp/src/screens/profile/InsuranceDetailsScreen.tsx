import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Edit2, ShieldCheck, Download } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export const InsuranceDetailsScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Insurance Details</Text>
        <TouchableOpacity style={styles.backButton}>
          <Edit2 size={20} color="#1F2937" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <ShieldCheck size={32} color="#059669" />
              <View style={styles.activeBadge}>
                <Text style={styles.activeBadgeText}>Active</Text>
              </View>
            </View>

            <Text style={styles.providerName}>Blue Cross Blue Shield</Text>
            <Text style={styles.planName}>Premium Health Plan PPO</Text>

            <View style={styles.divider} />

            <View style={styles.row}>
              <View style={styles.col}>
                <Text style={styles.label}>Member ID</Text>
                <Text style={styles.value}>ABC123456789</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.label}>Group Number</Text>
                <Text style={styles.value}>GRP98765</Text>
              </View>
            </View>

            <View style={styles.row}>
              <View style={styles.col}>
                <Text style={styles.label}>Valid From</Text>
                <Text style={styles.value}>01 Jan 2026</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.label}>Valid Thru</Text>
                <Text style={styles.value}>31 Dec 2026</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.downloadButton}>
            <Download size={20} color="#059669" />
            <Text style={styles.downloadButtonText}>Download E-Card</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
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
  card: {
    backgroundColor: '#0F172A',
    borderRadius: 24,
    padding: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  activeBadge: {
    backgroundColor: 'rgba(5, 150, 105, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#059669',
  },
  activeBadgeText: {
    color: '#34D399',
    fontSize: 12,
    fontWeight: 'bold',
  },
  providerName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  planName: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 24,
  },
  divider: {
    height: 1,
    backgroundColor: '#1E293B',
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  col: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ECFDF5',
    paddingVertical: 16,
    borderRadius: 16,
    marginTop: 32,
  },
  downloadButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#059669',
    marginLeft: 8,
  },
});
