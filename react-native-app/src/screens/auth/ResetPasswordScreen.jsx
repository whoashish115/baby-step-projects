import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, Platform, ScrollView, KeyboardAvoidingView } from 'react-native';
import { Text, TextInput, Button, useTheme } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'expo-router';

export default function ResetPasswordScreen() {
  const { colors } = useTheme();
  const { resetPasswordConfirm, loading, error, clearError } = useAuth(); // You need a method to confirm reset
  const [contact, setContact] = useState(''); // Or get from params/email link
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
      clearError();
    }
  }, [error]);

  const checkPasswordStrength = (pass) => {
    if (pass.length === 0) {
      setPasswordStrength('');
    } else if (pass.length < 6) {
      setPasswordStrength('Weak');
    } else if (/[A-Z]/.test(pass) && /[0-9]/.test(pass) && /[^A-Za-z0-9]/.test(pass)) {
      setPasswordStrength('Strong');
    } else {
      setPasswordStrength('Moderate');
    }
  };

  const isPasswordValid = () => {
    return (
      password.length >= 6 &&
      /[A-Z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[^A-Za-z0-9]/.test(password)
    );
  };

  const handleResetPassword = async () => {
    if (!password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    if (!isPasswordValid()) {
      Alert.alert('Error', 'Password must be at least 6 chars, include uppercase, number & special character.');
      return;
    }

    const result = await resetPasswordConfirm(contact, password); // implement in your hook
    if (result.success) {
      Alert.alert('Success', 'Password reset successfully!');
      router.push('(auth)/signin');
    } else {
      Alert.alert('Failed', result.error || 'Could not reset password.');
    }
  };

  // Password rules
  const hasCapital = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const minLength = password.length >= 6;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 20}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }} keyboardShouldPersistTaps="handled">

        {/* Title + Subtitle */}
        <View style={styles.titleContainer}>
          <Text style={[styles.title, { color: colors.onBackground }]}>Reset Password</Text>
          <Text style={[styles.subtitle, { color: colors.onBackground }]}>
            Enter your new password and confirm it to update your account.
          </Text>
        </View>

        {/* New Password */}
        <TextInput
          label="New Password"
          textColor={colors.onBackground} 
          mode="outlined"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            checkPasswordStrength(text);
          }}
          secureTextEntry={!showPassword}
          left={<TextInput.Icon icon="lock"  color={password ? colors.onBackground:colors.onSurface} />}
          right={
            <TextInput.Icon
              icon={showPassword ? 'eye-off' : 'eye'}  color={password ? colors.onBackground:colors.onSurface} 
              onPress={() => setShowPassword(!showPassword)}
            />
          }
          style={[styles.input, { backgroundColor: colors.surface }]}
        />

        {/* Password Strength & Rules */}
        {password.length > 0 && (
          <View style={styles.passwordInfo}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.passwordRule, { color: colors.onSurface }]}>{minLength ? '✅' : '❌'} At least 6 characters</Text>
              <Text style={[styles.passwordRule, { color: colors.onSurface }]}>{hasCapital ? '✅' : '❌'} One uppercase letter</Text>
              <Text style={[styles.passwordRule, { color: colors.onSurface }]}>{hasNumber ? '✅' : '❌'} One number</Text>
              <Text style={[styles.passwordRule, { color: colors.onSurface }]}>{hasSpecial ? '✅' : '❌'} One special character</Text>
            </View>
            <Text style={{ color: passwordStrength === 'Strong' ? 'green' : passwordStrength === 'Moderate' ? 'orange' : 'red', fontSize: 13 }}>
              Strength: {passwordStrength}
            </Text>
          </View>
        )}

        {/* Confirm Password */}
        <TextInput
          label="Confirm Password"
          textColor={colors.onBackground} 
          mode="outlined"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={!showConfirmPassword}
          left={<TextInput.Icon icon="lock-check"   color={confirmPassword ? colors.onBackground:colors.onSurface} />}
          right={
            <TextInput.Icon
              icon={showConfirmPassword ? 'eye-off' : 'eye'}   color={confirmPassword ? colors.onBackground:colors.onSurface}
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            />
          }
          style={[styles.input, { backgroundColor: colors.surface }]}
        />

        {/* Reset Password Button */}
        <Button
          mode="contained"
          onPress={handleResetPassword}
          disabled={loading || !isPasswordValid()}
          style={[styles.button, { backgroundColor: colors.primary }]}
          labelStyle={{ fontSize: 18 }}
        >
          {loading ? 'Resetting...' : 'Reset Password'}
        </Button>

        {/* Back to Sign-In */}
        <TouchableOpacity onPress={() => router.push('(auth)/signin')}>
          <Text style={[styles.link, { color: colors.onSurface }]}>Back to Sign In</Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  titleContainer: { marginBottom: 20, alignItems: 'flex-start' },
  title: { fontSize: 26, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 5, color: '#777' },
  input: { height: 55, marginBottom: 10 },
  button: { height: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  passwordInfo: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 8, marginBottom: 10, alignItems: 'center' },
  passwordRule: { fontSize: 14, marginBottom: 3 },
  link: { textAlign: 'center', fontSize: 14, marginTop: 10 },
});
