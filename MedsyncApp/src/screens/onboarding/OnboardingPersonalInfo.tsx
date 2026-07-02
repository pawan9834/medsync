import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, StyleSheet, KeyboardAvoidingView, Platform, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, MapPin, Calendar, Hash, ChevronDown, ChevronLeft, ChevronRight, X } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

import { useAuth } from '../../hooks/useAuth';

export const OnboardingPersonalInfo = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();

  const [gender, setGender] = useState(user?.gender || '');
  const [dob, setDob] = useState(user?.date_of_birth || '');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [country, setCountry] = useState('');
  const [zipCode, setZipCode] = useState('');

  const [showGenderModal, setShowGenderModal] = useState(false);

  const handleDobChange = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, '');
    let formatted = cleaned;
    if (cleaned.length > 2) {
      formatted = cleaned.slice(0, 2) + '-' + cleaned.slice(2);
    }
    if (cleaned.length > 4) {
      formatted = formatted.slice(0, 5) + '-' + cleaned.slice(4, 8);
    }
    setDob(formatted);
  };

  const handleNext = () => {
    const data = {
      gender,
      date_of_birth: dob,
      address,
      city,
      state,
      country,
      zip_code: zipCode,
    };
    navigation.navigate('OnboardingMedicalInfo', { personalData: data });
  };

  const renderInput = (label: string, value: string, setValue: (val: string) => void, Icon: any, options: any = {}) => (
    <View style={{ marginBottom: 20 }}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={[styles.inputContainer, options.multiline && { alignItems: 'flex-start', paddingVertical: 12 }]}>
        <Icon size={20} color="#9CA3AF" style={options.multiline ? { marginTop: 2 } : {}} />
        <TextInput
          style={[styles.input, options.multiline && { height: 80, textAlignVertical: 'top' }]}
          value={value}
          onChangeText={setValue}
          keyboardType={options.keyboardType || 'default'}
          multiline={options.multiline || false}
          placeholder={options.placeholder || ''}
          placeholderTextColor="#9CA3AF"
        />
      </View>
    </View>
  );


  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Step 1: Personal Information</Text>
          <Text style={styles.subtitle}>Let's complete your profile</Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.formContainer}>

            {/* Custom Gender Dropdown */}
            <View style={{ marginBottom: 20 }}>
              <Text style={styles.inputLabel}>Gender</Text>
              <TouchableOpacity style={styles.inputContainer} onPress={() => setShowGenderModal(true)} activeOpacity={0.7}>
                <User size={20} color="#9CA3AF" />
                <Text style={[styles.inputText, !gender && { color: '#9CA3AF' }]}>
                  {gender || 'Select Gender'}
                </Text>
                <ChevronDown size={20} color="#9CA3AF" style={{ marginLeft: 'auto' }} />
              </TouchableOpacity>
            </View>

            {renderInput('Date of Birth', dob, handleDobChange, Calendar, { keyboardType: 'numeric', placeholder: 'DD-MM-YYYY' })}
            {renderInput('Address', address, setAddress, MapPin, { multiline: true, placeholder: 'e.g., Flat 4B, MG Road' })}
            {renderInput('City', city, setCity, MapPin, { placeholder: 'e.g., Mumbai' })}
            {renderInput('State', state, setState, MapPin, { placeholder: 'e.g., Maharashtra' })}
            {renderInput('Country', country, setCountry, MapPin, { placeholder: 'e.g., India' })}
            {renderInput('Zip Code', zipCode, setZipCode, Hash, { keyboardType: 'numeric', placeholder: 'e.g., 400001' })}

            <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
              <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Gender Modal */}
      <Modal visible={showGenderModal} transparent animationType="fade">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowGenderModal(false)}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Gender</Text>
            {['Male', 'Female', 'Other', 'Prefer not to say'].map(item => (
              <TouchableOpacity
                key={item}
                style={styles.modalOption}
                onPress={() => {
                  setGender(item);
                  setShowGenderModal(false);
                }}
              >
                <Text style={[styles.modalOptionText, gender === item && { color: '#059669', fontWeight: 'bold' }]}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>



    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  formContainer: {
    padding: 24,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#1F2937',
  },
  inputText: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#1F2937',
  },
  nextButton: {
    backgroundColor: '#059669',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    width: '100%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  modalOption: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modalOptionText: {
    fontSize: 16,
    color: '#4B5563',
  },
  calendarHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  calendarControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  calendarMonthText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  calendarWeekRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  calendarWeekText: {
    width: '14%',
    textAlign: 'center',
    color: '#6B7280',
    fontWeight: 'bold',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  calendarDay: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarDayText: {
    fontSize: 14,
    color: '#1F2937',
  },
});
