import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Platform, StyleSheet, ActivityIndicator, TextInput, KeyboardAvoidingView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Edit2, Save, X } from 'lucide-react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { getProfile, updateProfile } from '../../services/profileService';
import Toast from 'react-native-toast-message';

export const MedicalInformationScreen = () => {
  const navigation = useNavigation<any>();
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<any>(null);

  const [gender, setGender] = useState('');
  const [dob, setDob] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [allergies, setAllergies] = useState('');
  const [medicalConditions, setMedicalConditions] = useState('');

  useEffect(() => {
    if (isFocused) {
      fetchProfile();
    }
  }, [isFocused]);

  const fetchProfile = async () => {
    setLoading(true);
    const response = await getProfile();
    if (response.success) {
      const user = response.data.user;
      setProfile(user);
      setGender(user.gender || '');
      setDob(user.date_of_birth || '');
      setBloodGroup(user.blood_group || '');
      setHeight(user.height ? String(user.height) : '');
      setWeight(user.weight ? String(user.weight) : '');
      setAllergies(user.allergies || '');
      setMedicalConditions(user.medical_conditions || '');
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    const response = await updateProfile({
      ...profile,
      gender,
      date_of_birth: dob,
      blood_group: bloodGroup,
      height: Number(height),
      weight: Number(weight),
      allergies,
      medical_conditions: medicalConditions,
    });
    if (response.success) {
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Medical information updated successfully',
        position: 'top',
        visibilityTime: 3000,
      });
      setIsEditing(false);
      fetchProfile();
    } else {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: response.message,
        position: 'bottom',
        visibilityTime: 3000,
      });
    }
    setSaving(false);
  };

  const renderField = (label: string, value: string, editValue: string, setEditValue: (v: string) => void, multiline = false, keyboardType: any = 'default') => {
    return (
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>{label}</Text>
        {isEditing ? (
          <TextInput
            style={[styles.input, multiline && { height: 80, textAlignVertical: 'top' }]}
            value={editValue}
            onChangeText={setEditValue}
            multiline={multiline}
            keyboardType={keyboardType}
            placeholder={`Enter ${label.toLowerCase()}`}
            placeholderTextColor="#9CA3AF"
          />
        ) : (
          <Text style={styles.infoValue}>{value || 'Not specified'}</Text>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <ChevronLeft size={24} color="#1F2937" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Medical Info</Text>
          {isEditing ? (
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity style={[styles.backButton, { marginRight: 8 }]} onPress={() => setIsEditing(false)}>
                <X size={20} color="#6B7280" />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.backButton, { backgroundColor: '#059669' }]} onPress={handleSave} disabled={saving}>
                {saving ? <ActivityIndicator size="small" color="#FFFFFF" /> : <Save size={20} color="#FFFFFF" />}
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.backButton} onPress={() => setIsEditing(true)}>
              <Edit2 size={20} color="#1F2937" />
            </TouchableOpacity>
          )}
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.contentContainer}>
            {loading ? (
              <ActivityIndicator size="large" color="#059669" style={{ marginTop: 50 }} />
            ) : (
              <View style={styles.card}>
                {renderField('Gender', profile?.gender, gender, setGender)}
                {renderField('Date of Birth', profile?.date_of_birth, dob, setDob)}
                {renderField('Blood Group', profile?.blood_group, bloodGroup, setBloodGroup)}
                {renderField('Height (cm)', profile?.height ? `${profile.height} cm` : '', height, setHeight, false, 'numeric')}
                {renderField('Weight (kg)', profile?.weight ? `${profile.weight} kg` : '', weight, setWeight, false, 'numeric')}
                {renderField('Allergies', profile?.allergies, allergies, setAllergies, true)}
                {renderField('Medical Conditions', profile?.medical_conditions, medicalConditions, setMedicalConditions, true)}
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 20,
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
  infoRow: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  infoLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    lineHeight: 24,
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1F2937',
  },
});
