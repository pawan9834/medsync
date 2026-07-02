import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, StyleSheet, ActivityIndicator, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Camera, User, Phone, MapPin, Activity, Calendar, Heart, Hash, Edit2, Save, X } from 'lucide-react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { getProfile, updateProfile } from '../../services/profileService';
import Toast from 'react-native-toast-message';

export const EditProfileScreen = () => {
  const navigation = useNavigation<any>();
  const isFocused = useIsFocused();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<any>(null);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('');
  const [dob, setDob] = useState('');

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [country, setCountry] = useState('');
  const [zipCode, setZipCode] = useState('');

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

  const handleFullNameChange = (text: string) => {
    const parts = text.split(' ');
    setFirstName(parts[0] || '');
    setLastName(parts.slice(1).join(' ') || '');
  };
  const fetchProfile = async () => {
    setLoading(true);
    const response = await getProfile();
    if (response.success) {
      const user = response.data.user;
      setProfile(user);
      setFirstName(user.first_name || '');
      setLastName(user.last_name || '');
      setPhone(user.phone || '');
      setGender(user.gender || '');
      setDob(user.date_of_birth || '');

      setAddress(user.address || '');
      setCity(user.city || '');
      setState(user.state || '');
      setCountry(user.country || '');
      setZipCode(user.zip_code || '');

    }
    setLoading(false);
  };

  useEffect(() => {
    if (isFocused) {
      fetchProfile();
    }
  }, [isFocused]);

  const handleSave = async () => {
    setSaving(true);
    const response = await updateProfile({
      ...profile,
      first_name: firstName,
      last_name: lastName,
      phone,
      gender,
      date_of_birth: dob,

      address,
      city,
      state,
      country,
      zip_code: zipCode,

    });

    if (response.success) {
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Profile Updated Successfully',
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
        position: 'top',
        visibilityTime: 3000,
      });
    }
    setSaving(false);
  };

  const renderInput = (label: string, value: string, setValue: (val: string) => void, Icon: any, options: any = {}) => (
    <View style={styles.infoRow}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
        <Icon size={16} color="#6B7280" style={{ marginRight: 6 }} />
        <Text style={styles.infoLabel}>{label}</Text>
      </View>
      {isEditing ? (
        <TextInput
          style={[styles.input, options.multiline && { height: 80, textAlignVertical: 'top' }]}
          value={value}
          onChangeText={setValue}
          keyboardType={options.keyboardType || 'default'}
          multiline={options.multiline || false}
          placeholder={options.placeholder || `Enter ${label.toLowerCase()}`}
          placeholderTextColor="#9CA3AF"
        />
      ) : (
        <Text style={styles.infoValue}>{value || 'Not specified'}</Text>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile Info</Text>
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
        {loading ? (
          <ActivityIndicator size="large" color="#059669" style={{ marginTop: 50 }} />
        ) : (
          <>
            <View style={styles.avatarSection}>
              <View style={styles.avatar}>
                <Text style={styles.avatarInitials}>
                  {firstName ? firstName[0] : 'U'}
                  {lastName ? lastName[0] : ''}
                </Text>
                {isEditing && (
                  <TouchableOpacity style={styles.cameraButton}>
                    <Camera size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                )}
              </View>
            </View>

            <View style={styles.contentContainer}>
              <View style={styles.card}>
                {renderInput('Full Name', firstName + (lastName ? ' ' + lastName : ''), handleFullNameChange, User)}
                {renderInput('Phone Number', phone, setPhone, Phone, { keyboardType: 'phone-pad' })}
                {renderInput('Gender', gender, setGender, User, { placeholder: 'e.g., Male, Female' })}
                {renderInput('Date of Birth', dob, handleDobChange, Calendar, { placeholder: 'DD-MM-YYYY', keyboardType: 'numeric' })}
                {renderInput('Address', address, setAddress, MapPin, { multiline: true, placeholder: 'e.g., Flat 4B, MG Road' })}
                {renderInput('City', city, setCity, MapPin, { placeholder: 'e.g., Mumbai' })}
                {renderInput('State', state, setState, MapPin, { placeholder: 'e.g., Maharashtra' })}
                {renderInput('Country', country, setCountry, MapPin, { placeholder: 'e.g., India' })}
                <View style={{ borderBottomWidth: 0, paddingVertical: 16 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                    <Hash size={16} color="#6B7280" style={{ marginRight: 6 }} />
                    <Text style={styles.infoLabel}>Zip Code</Text>
                  </View>
                  {isEditing ? (
                    <TextInput
                      style={styles.input}
                      value={zipCode}
                      onChangeText={setZipCode}
                      keyboardType="numeric"
                      placeholder="e.g., 400001"
                      placeholderTextColor="#9CA3AF"
                    />
                  ) : (
                    <Text style={styles.infoValue}>{zipCode || 'Not specified'}</Text>
                  )}
                </View>
              </View>
            </View>
          </>
        )}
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
  avatarSection: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: '#F3F4F6',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  avatarInitials: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#059669',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#059669',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#F3F4F6',
  },
  contentContainer: {
    padding: 24,
    paddingTop: 0,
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
    fontWeight: '500',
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
    marginTop: 4,
  },
});
