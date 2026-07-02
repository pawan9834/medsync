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
import { register, login } from '../../services/authService';
import { saveToken, saveUser } from '../../utils/storage';
import { useAuth } from '../../hooks/useAuth';
import { Mail, Lock, HeartPulse, Eye, EyeOff, User, Phone } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './Login.styles';

export const LoginScreen = () => {
  const { setIsAuthenticated } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const role = 'patient';

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [focusedInput, setFocusedInput] = useState<'firstName' | 'lastName' | 'phone' | 'email' | 'password' | 'confirmPassword' | null>(null);

  const navigation = useNavigation<any>();

  const handleSubmit = async () => {
    if (isLogin) {
      if (!email || !password) {
        Alert.alert('Error', 'Please enter email and password');
        return;
      }

      setIsLoading(true);
      const response = await login({ email, password });
      setIsLoading(false);

      if (response.success) {
        if (response.data?.token) {
          await saveToken(response.data.token);
        }
        if (response.data?.user) {
          await saveUser(response.data.user);
        }
        setIsAuthenticated(true);
      } else {
        Alert.alert('Login Failed', response.message || 'Invalid credentials');
      }
    } else {
      if (!firstName) return;
      if (!lastName) return;
      if (!phone) return;
      if (!email) return;
      if (!password) return;

      if (password !== confirmPassword) {
        Alert.alert('Error', 'Passwords do not match');
        return;
      }

      setIsLoading(true);
      const response = await register({
        first_name: firstName,
        last_name: lastName,
        email,
        password,
        phone,
      });
      setIsLoading(false);

      if (response.success) {
        navigation.navigate('OTPVerification', { email });
      } else {
        Alert.alert('Registration Failed', response.message || 'An error occurred during registration.');
      }
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFirstName('');
    setLastName('');
    setPhone('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmPassword(false);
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
          <View style={styles.headerContainer}>
            <View style={styles.iconContainer}>
              <HeartPulse size={32} color="#059669" strokeWidth={2.5} />
            </View>
            <Text style={styles.title}>
              {isLogin ? 'Welcome to MedSync' : 'Create an Account'}
            </Text>
            <Text style={styles.subtitle}>
              {isLogin
                ? 'Sign in to manage your medical records and appointments'
                : 'Join MedSync to start managing your healthcare journey'}
            </Text>
          </View>

          <View style={styles.formContainer}>


            {!isLogin && (
              <>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>First Name</Text>
                  <View
                    style={[
                      styles.inputWrapper,
                      focusedInput === 'firstName' && styles.inputWrapperFocused,
                    ]}
                  >
                    <User
                      size={20}
                      color={focusedInput === 'firstName' ? '#059669' : '#9CA3AF'}
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Enter your first name"
                      placeholderTextColor="#9CA3AF"
                      autoCapitalize="words"
                      autoCorrect={false}
                      value={firstName}
                      onChangeText={setFirstName}
                      onFocus={() => setFocusedInput('firstName')}
                      onBlur={() => setFocusedInput(null)}
                    />
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Last Name</Text>
                  <View
                    style={[
                      styles.inputWrapper,
                      focusedInput === 'lastName' && styles.inputWrapperFocused,
                    ]}
                  >
                    <User
                      size={20}
                      color={focusedInput === 'lastName' ? '#059669' : '#9CA3AF'}
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Enter your last name"
                      placeholderTextColor="#9CA3AF"
                      autoCapitalize="words"
                      autoCorrect={false}
                      value={lastName}
                      onChangeText={setLastName}
                      onFocus={() => setFocusedInput('lastName')}
                      onBlur={() => setFocusedInput(null)}
                    />
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Phone Number</Text>
                  <View
                    style={[
                      styles.inputWrapper,
                      focusedInput === 'phone' && styles.inputWrapperFocused,
                    ]}
                  >
                    <Phone
                      size={20}
                      color={focusedInput === 'phone' ? '#059669' : '#9CA3AF'}
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Enter your phone number"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="phone-pad"
                      autoCorrect={false}
                      value={phone}
                      onChangeText={setPhone}
                      onFocus={() => setFocusedInput('phone')}
                      onBlur={() => setFocusedInput(null)}
                    />
                  </View>
                </View>
              </>
            )}

            {/* Email Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <View
                style={[
                  styles.inputWrapper,
                  focusedInput === 'email' && styles.inputWrapperFocused,
                ]}
              >
                <Mail
                  size={20}
                  color={focusedInput === 'email' ? '#059669' : '#9CA3AF'}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setFocusedInput('email')}
                  onBlur={() => setFocusedInput(null)}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Password</Text>
              <View
                style={[
                  styles.inputWrapper,
                  focusedInput === 'password' && styles.inputWrapperFocused,
                ]}
              >
                <Lock
                  size={20}
                  color={focusedInput === 'password' ? '#059669' : '#9CA3AF'}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder={isLogin ? "Enter your password" : "Create a password"}
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setFocusedInput('password')}
                  onBlur={() => setFocusedInput(null)}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  {showPassword ? (
                    <EyeOff size={20} color="#9CA3AF" />
                  ) : (
                    <Eye size={20} color="#9CA3AF" />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            {!isLogin && (
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Confirm Password</Text>
                <View
                  style={[
                    styles.inputWrapper,
                    focusedInput === 'confirmPassword' && styles.inputWrapperFocused,
                  ]}
                >
                  <Lock
                    size={20}
                    color={focusedInput === 'confirmPassword' ? '#059669' : '#9CA3AF'}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Confirm your password"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry={!showConfirmPassword}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    onFocus={() => setFocusedInput('confirmPassword')}
                    onBlur={() => setFocusedInput(null)}
                  />
                  <TouchableOpacity
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={20} color="#9CA3AF" />
                    ) : (
                      <Eye size={20} color="#9CA3AF" />
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {isLogin && (
              <TouchableOpacity
                style={styles.forgotPasswordContainer}
                onPress={() => navigation.navigate('ForgotPassword')}
              >
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={[styles.loginButton, !isLogin && { marginTop: 12 }, isLoading && { opacity: 0.7 }]}
              activeOpacity={0.8}
              onPress={handleSubmit}
              disabled={isLoading}
            >
              <Text style={styles.loginButtonText}>
                {isLoading 
                  ? (isLogin ? 'Signing in...' : 'Creating...') 
                  : (isLogin ? 'Sign In' : 'Create Account')}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>
              {isLogin ? "Don't have an account?" : "Already have an account?"}
            </Text>
            <TouchableOpacity
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              onPress={toggleMode}
            >
              <Text style={styles.signupText}>
                {isLogin ? 'Create an account' : 'Sign in'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
