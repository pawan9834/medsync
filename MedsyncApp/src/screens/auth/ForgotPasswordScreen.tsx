import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Mail, KeyRound, ChevronLeft } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './ForgotPassword.styles';
import { forgotPassword } from '../../services/authService';

export const ForgotPasswordScreen = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const navigation = useNavigation<any>();

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      Alert.alert('Validation', 'Please enter your email.');
      return;
    }

    try {
      setLoading(true);

      const response = await forgotPassword(email);

      if (!response.success) {
        Alert.alert('Error', response.message);
        return;
      }

      Alert.alert('Success', response.data.message);

      navigation.navigate('VerifyResetOTP', {
        email,
      });

    } catch (error) {
      Alert.alert('Error', 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableOpacity style={styles.topBackButton} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color="#1A1D23" />
        </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.headerContainer}>
            <View style={styles.iconContainer}>
              <KeyRound size={32} color="#059669" strokeWidth={2.5} />
            </View>
            <Text style={styles.title}>Forgot Password?</Text>
            <Text style={styles.subtitle}>
              Don't worry! It happens. Please enter the email associated with your account.
            </Text>
          </View>

          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <View style={[styles.inputWrapper, isFocused && styles.inputWrapperFocused]}>
                <Mail size={20} color={isFocused ? '#059669' : '#9CA3AF'} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                />
              </View>
            </View>

            <TouchableOpacity style={styles.submitButton} activeOpacity={0.8} onPress={handleForgotPassword} disabled={loading}>
              <Text style={styles.submitButtonText}>{loading ? 'Sending OTP...' : 'Send OTP'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.bottomBackButton} onPress={() => navigation.goBack()}>
              <Text style={styles.bottomBackButtonText}>Back to Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
