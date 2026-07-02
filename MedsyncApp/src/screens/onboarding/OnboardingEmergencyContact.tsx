import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, StyleSheet, KeyboardAvoidingView, Platform, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Phone, Users } from 'lucide-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { updateProfile } from '../../services/profileService';
import { useAuth } from '../../hooks/useAuth';
import { SelectPicker } from '../../components/common/SelectPicker';

export const OnboardingEmergencyContact = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { checkProfileCompletion } = useAuth();
  const { medicalData } = route.params || {};

  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [emergencyRelation, setEmergencyRelation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFinish = async () => {
    setIsLoading(true);
    const finalData = {
      ...medicalData,
      emergency_contact_name: emergencyName,
      emergency_contact_number: emergencyPhone,
      emergency_contact_relation: emergencyRelation,
    };

    const response = await updateProfile(finalData);
    setIsLoading(false);

    if (response.success) {
      // Refresh AuthContext profile completion check, which will switch to AppNavigator
      await checkProfileCompletion();
    } else {
      Alert.alert('Error', response.message || 'Failed to complete profile.');
    }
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
          <Text style={styles.headerTitle}>Step 3: Emergency Contact</Text>
          <Text style={styles.subtitle}>Final step to complete your profile</Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.formContainer}>
            {renderInput('Emergency Contact Name', emergencyName, setEmergencyName, User)}
            {renderInput('Emergency Contact Phone', emergencyPhone, setEmergencyPhone, Phone, { keyboardType: 'phone-pad' })}
            <SelectPicker
              label="Relation"
              value={emergencyRelation}
              onValueChange={setEmergencyRelation}
              options={['Father', 'Mother', 'Son', 'Sister', 'Brother', 'Husband', 'Wife', 'Other']}
              icon={Users}
            />

            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()} disabled={isLoading}>
                <Text style={styles.backButtonText}>Back</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.finishButton} onPress={handleFinish} disabled={isLoading}>
                {isLoading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.finishButtonText}>Finish Setup</Text>
                )}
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
  finishButton: {
    flex: 2,
    backgroundColor: '#059669',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  finishButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
