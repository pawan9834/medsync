import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Platform, StyleSheet, ActivityIndicator, TextInput, KeyboardAvoidingView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Edit2, PhoneCall, Save, X, Users } from 'lucide-react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { getProfile, updateProfile } from '../../services/profileService';
import Toast from 'react-native-toast-message';
import { SelectPicker } from '../../components/common/SelectPicker';

export const EmergencyContactScreen = () => {
  const navigation = useNavigation<any>();
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<any>(null);

  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [emergencyRelation, setEmergencyRelation] = useState('');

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
      setEmergencyName(user.emergency_contact_name || '');
      setEmergencyPhone(user.emergency_contact_number || user.emergency_contact_phone || '');
      setEmergencyRelation(user.emergency_contact_relation || '');
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    const response = await updateProfile({
      ...profile,
      emergency_contact_name: emergencyName,
      emergency_contact_number: emergencyPhone,
      emergency_contact_relation: emergencyRelation,
    });
    if (response.success) {
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Emergency contact updated successfully',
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

  const renderField = (label: string, editValue: string, setEditValue: (v: string) => void, keyboardType: any = 'default') => {
    return (
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>{label}</Text>
        <TextInput
          style={styles.input}
          value={editValue}
          onChangeText={setEditValue}
          keyboardType={keyboardType}
          placeholder={`Enter ${label.toLowerCase()}`}
          placeholderTextColor="#9CA3AF"
        />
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
          <Text style={styles.headerTitle}>Emergency Contacts</Text>
          {isEditing ? (
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity style={[styles.backButton, { marginRight: 8 }]} onPress={() => setIsEditing(false)}>
                <X size={20} color="#6B7280" />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.backButton, { backgroundColor: '#DC2626' }]} onPress={handleSave} disabled={saving}>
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
            <Text style={styles.description}>
              These contacts will be notified in case of a medical emergency.
            </Text>

            {loading ? (
              <ActivityIndicator size="large" color="#DC2626" style={{ marginTop: 50 }} />
            ) : isEditing ? (
              <View style={styles.card}>
                {renderField('Contact Name', emergencyName, setEmergencyName)}
                {renderField('Contact Phone', emergencyPhone, setEmergencyPhone, 'phone-pad')}
                <SelectPicker
                  label="Relation"
                  value={emergencyRelation}
                  onValueChange={setEmergencyRelation}
                  options={['Father', 'Mother', 'Son', 'Sister', 'Brother', 'Husband', 'Wife', 'Other']}
                  icon={Users}
                />
              </View>
            ) : profile?.emergency_contact_name ? (
              <View style={styles.contactCard}>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactName}>
                    {profile.emergency_contact_name} {profile.emergency_contact_relation ? `(${profile.emergency_contact_relation})` : ''}
                  </Text>
                  <Text style={styles.contactPhone}>{profile.emergency_contact_number || profile.emergency_contact_phone}</Text>
                </View>
                <TouchableOpacity style={styles.callButton}>
                  <PhoneCall size={20} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            ) : (
              <Text style={{ textAlign: 'center', color: '#6B7280', marginTop: 20 }}>
                No emergency contacts specified.
              </Text>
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
  description: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
    lineHeight: 20,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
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
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  contactPhone: {
    fontSize: 14,
    color: '#6B7280',
  },
  callButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DC2626',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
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
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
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
