import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Switch, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Bell, Moon, Globe, Shield, ChevronRight } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export const SettingsScreen = () => {
  const navigation = useNavigation<any>();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [biometrics, setBiometrics] = useState(true);

  const renderSettingRow = (icon: any, title: string, rightElement: any, color: string) => {
    const Icon = icon;
    return (
      <View style={styles.settingRow}>
        <View style={styles.settingLeft}>
          <View style={[styles.iconContainer, { backgroundColor: `${color}15` }]}>
            <Icon size={20} color={color} />
          </View>
          <Text style={styles.settingTitle}>{title}</Text>
        </View>
        {rightElement}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          
          <Text style={styles.sectionTitle}>General</Text>
          <View style={styles.card}>
            {renderSettingRow(Bell, 'Push Notifications', (
              <Switch 
                value={notifications} 
                onValueChange={setNotifications} 
                trackColor={{ false: '#E5E7EB', true: '#059669' }}
              />
            ), '#3B82F6')}
            
            <View style={styles.divider} />
            
            {renderSettingRow(Moon, 'Dark Mode', (
              <Switch 
                value={darkMode} 
                onValueChange={setDarkMode} 
                trackColor={{ false: '#E5E7EB', true: '#059669' }}
              />
            ), '#8B5CF6')}

            <View style={styles.divider} />
            
            {renderSettingRow(Globe, 'Language', (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.rightText}>English (US)</Text>
                <ChevronRight size={20} color="#9CA3AF" />
              </View>
            ), '#10B981')}
          </View>

          <Text style={styles.sectionTitle}>Privacy & Security</Text>
          <View style={styles.card}>
            {renderSettingRow(Shield, 'Biometric Login', (
              <Switch 
                value={biometrics} 
                onValueChange={setBiometrics} 
                trackColor={{ false: '#E5E7EB', true: '#059669' }}
              />
            ), '#F59E0B')}
          </View>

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
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
    marginLeft: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingTitle: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
  },
  rightText: {
    fontSize: 14,
    color: '#6B7280',
    marginRight: 4,
  },
});
