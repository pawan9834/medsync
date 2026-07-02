import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Activity, Heart } from 'lucide-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

export const OnboardingMedicalInfo = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { personalData } = route.params || {};

  const [bloodGroup, setBloodGroup] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [allergies, setAllergies] = useState('');
  const [medicalConditions, setMedicalConditions] = useState('');

  const handleNext = () => {
    const data = {
      ...personalData,
      blood_group: bloodGroup,
      height: Number(height),
      weight: Number(weight),
      allergies,
      medical_conditions: medicalConditions,
    };
    navigation.navigate('OnboardingEmergencyContact', { medicalData: data });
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
          <Text style={styles.headerTitle}>Step 2: Medical Info</Text>
          <Text style={styles.subtitle}>Help us understand your health better</Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.formContainer}>
            {renderInput('Blood Group', bloodGroup, setBloodGroup, Heart, { placeholder: 'e.g., B+, O-' })}
            {renderInput('Height (cm)', height, setHeight, Activity, { keyboardType: 'numeric' })}
            {renderInput('Weight (kg)', weight, setWeight, Activity, { keyboardType: 'numeric' })}
            {renderInput('Allergies', allergies, setAllergies, Activity, { multiline: true })}
            {renderInput('Medical Conditions', medicalConditions, setMedicalConditions, Activity, { multiline: true })}

            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Text style={styles.backButtonText}>Back</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                <Text style={styles.nextButtonText}>Next</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  backButton: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginRight: 10,
  },
  backButtonText: {
    color: '#4B5563',
    fontSize: 16,
    fontWeight: 'bold',
  },
  nextButton: {
    flex: 2,
    backgroundColor: '#059669',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
