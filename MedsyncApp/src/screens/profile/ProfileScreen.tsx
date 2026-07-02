import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Settings, Lock, Edit3, ChevronRight, LogOut, Phone, FileText } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './Profile.styles';
import { useAuth } from '../../hooks/useAuth';
import { getProfile } from '../../services/profileService';

export const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const { logout } = useAuth();

  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    setLoading(true);

    const response = await getProfile();

    if (response.success) {
      setProfile(response.data.user);
    } else {
      console.log(response.message);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleLogout = async () => {
    await logout();
  };

  const renderMenuItem = (title: string, Icon: any, onPress: () => void) => (
    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={onPress}>
      <View style={styles.menuItemLeft}>
        <View style={styles.menuIconContainer}>
          <Icon size={20} color="#059669" />
        </View>
        <Text style={styles.menuItemText}>{title}</Text>
      </View>
      <ChevronRight size={20} color="#9CA3AF" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={styles.profileAvatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarInitials}>
                {profile?.first_name ? profile.first_name[0] : 'U'}
                {profile?.last_name ? profile.last_name[0] : ''}
              </Text>
            </View>
            <TouchableOpacity style={styles.editAvatarButton}>
              <Edit3 size={14} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.contentContainer}>
            <Text style={styles.userName}>
              {profile?.first_name} {profile?.last_name}
            </Text>
            <Text style={styles.userEmail}>{profile?.email}</Text>
            {profile?.phone && <Text style={styles.userEmail}>{profile?.phone}</Text>}

            <View style={styles.section}>
              {renderMenuItem('Personal Information', User, () => navigation.navigate('EditProfile'))}
              {renderMenuItem('Medical Information', FileText, () => navigation.navigate('MedicalInformation'))}
              {renderMenuItem('Emergency Contact', Phone, () => navigation.navigate('EmergencyContact'))}
              {renderMenuItem('Insurance Details', FileText, () => navigation.navigate('InsuranceDetails'))}
            </View>

            <View style={styles.section}>
              {renderMenuItem('Change Password', Lock, () => navigation.navigate('ChangePassword'))}
              {renderMenuItem('Settings', Settings, () => navigation.navigate('Settings'))}
            </View>

            <TouchableOpacity style={styles.logoutButton} activeOpacity={0.8} onPress={handleLogout}>
              <LogOut size={20} color="#DC2626" />
              <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
