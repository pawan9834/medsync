import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, PhoneCall, AlertTriangle, Navigation, MapPin } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export const EmergencySOSScreen = () => {
  const navigation = useNavigation<any>();

  const contacts = [
    { id: 1, name: 'Ambulance', number: '911', icon: PhoneCall, color: '#DC2626' },
    { id: 2, name: 'Police', number: '911', icon: AlertTriangle, color: '#2563EB' },
    { id: 3, name: 'John Doe (Father)', number: '+1 234 567 8900', icon: PhoneCall, color: '#059669' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Emergency SOS</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          
          <View style={styles.sosContainer}>
            <TouchableOpacity style={styles.sosButton} activeOpacity={0.8}>
              <View style={styles.sosInner}>
                <Text style={styles.sosText}>SOS</Text>
              </View>
            </TouchableOpacity>
            <Text style={styles.sosHelpText}>Press and hold for 3 seconds to call emergency services</Text>
          </View>

          <View style={styles.locationCard}>
            <View style={styles.locationHeader}>
              <MapPin size={20} color="#DC2626" />
              <Text style={styles.locationTitle}>Your Current Location</Text>
            </View>
            <Text style={styles.locationText}>123 Health Ave, New York, NY 10001</Text>
            <TouchableOpacity style={styles.locationAction}>
              <Navigation size={16} color="#3B82F6" />
              <Text style={styles.locationActionText}>Share Location</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Emergency Contacts</Text>

          {contacts.map((contact) => {
            const Icon = contact.icon;
            return (
              <View key={contact.id} style={styles.contactCard}>
                <View style={[styles.iconContainer, { backgroundColor: `${contact.color}15` }]}>
                  <Icon size={24} color={contact.color} />
                </View>
                <View style={styles.contactTextContainer}>
                  <Text style={styles.contactName}>{contact.name}</Text>
                  <Text style={styles.contactNumber}>{contact.number}</Text>
                </View>
                <TouchableOpacity style={styles.callButton}>
                  <PhoneCall size={20} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            )
          })}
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
    color: '#DC2626',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 24,
  },
  sosContainer: {
    alignItems: 'center',
    marginVertical: 32,
  },
  sosButton: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(220, 38, 38, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  sosInner: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#DC2626',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#DC2626',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  sosText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  sosHelpText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  locationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#FCA5A5',
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 8,
  },
  locationText: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 16,
    marginLeft: 28,
  },
  locationAction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 28,
  },
  locationActionText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  contactTextContainer: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  contactNumber: {
    fontSize: 14,
    color: '#6B7280',
  },
  callButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
