import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ShieldCheck } from 'lucide-react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { styles } from './Otp.styles';

const OTP_LENGTH = 6;
const HARDCODED_OTP = '111111';

export const OtpScreen = () => {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const { email, intent, role } = (route.params as { email?: string; intent?: string; role?: string }) || { email: 'your email', role: 'patient' };

  const [otp, setOtp] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    // Focus the hidden input when screen mounts
    const timeout = setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
    return () => clearTimeout(timeout);
  }, []);

  const handleVerify = () => {
    if (otp.length !== OTP_LENGTH) return;
    
    if (otp === HARDCODED_OTP) {
      setError('');
      console.log('OTP Verified Successfully for email:', email);
      if (intent === 'forgot_password') {
        navigation.navigate('ResetPassword', { email });
      } else {
        if (role === 'doctor') {
          navigation.reset({ index: 0, routes: [{ name: 'DoctorTabs' }] });
        } else if (role === 'lab_tech') {
          navigation.reset({ index: 0, routes: [{ name: 'LabTabs' }] });
        } else {
          navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
        }
      }
    } else {
      setError('Invalid OTP code. Please try again.');
    }
  };

  const handlePressContainer = () => {
    inputRef.current?.focus();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.headerContainer}>
            <View style={styles.iconContainer}>
              <ShieldCheck size={32} color="#059669" strokeWidth={2.5} />
            </View>
            <Text style={styles.title}>Verification Code</Text>
            <Text style={styles.subtitle}>
              We have sent a verification code to{'\n'}
              <Text style={styles.emailText}>{email}</Text>
            </Text>
          </View>

          {/* OTP Input UI */}
          <Pressable style={styles.otpContainer} onPress={handlePressContainer}>
            {Array(OTP_LENGTH)
              .fill(0)
              .map((_, index) => {
                const digit = otp[index] || '';
                const isCurrentDigit = index === otp.length;
                const isLastDigit = index === OTP_LENGTH - 1;
                const isBoxFocused = isFocused && (isCurrentDigit || (otp.length === OTP_LENGTH && isLastDigit));

                return (
                  <View
                    key={index}
                    style={[
                      styles.otpInputWrap,
                      isBoxFocused && styles.otpInputWrapFocused,
                      !!error && styles.otpInputWrapError,
                    ]}
                  >
                    <Text style={styles.otpText}>{digit}</Text>
                  </View>
                );
              })}
          </Pressable>

          {/* Hidden Text Input */}
          <TextInput
            ref={inputRef}
            style={styles.hiddenInput}
            value={otp}
            onChangeText={(text) => {
              setError('');
              setOtp(text.replace(/[^0-9]/g, '').slice(0, OTP_LENGTH));
            }}
            keyboardType="number-pad"
            maxLength={OTP_LENGTH}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            autoFocus
          />

          {!!error && <Text style={styles.errorText}>{error}</Text>}

          {/* Verify Button */}
          <TouchableOpacity
            style={[
              styles.verifyButton,
              otp.length < OTP_LENGTH && styles.verifyButtonDisabled,
            ]}
            activeOpacity={0.8}
            onPress={handleVerify}
            disabled={otp.length < OTP_LENGTH}
          >
            <Text style={styles.verifyButtonText}>Verify</Text>
          </TouchableOpacity>

          {/* Resend */}
          <View style={styles.resendContainer}>
            <Text style={styles.resendText}>Didn't receive the code?</Text>
            <TouchableOpacity hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Text style={styles.resendLink}>Resend Code</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
