import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, Platform, ScrollView, KeyboardAvoidingView } from 'react-native';
import { Text, TextInput, Button, useTheme } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'expo-router';

export default function ForgotPasswordScreen() {
  const { colors } = useTheme();
  const { resetPassword, loading, error, clearError } = useAuth();
  const [contact, setContact] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
      clearError();
    }
  }, [error]);

  const handleResetPassword = async () => {
    if (!contact) {
      Alert.alert('Error', 'Please enter your email or phone');
      return;
    }

    const result = await resetPassword(contact);
    if (result.success) {
      Alert.alert(
        'Success',
        'If this email or phone exists in our system, you will receive instructions to reset your password.'
      );
      router.push('(auth)/signin');
    } else {
      Alert.alert('Failed', result.error || 'Unable to reset password');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 20}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }} keyboardShouldPersistTaps="handled">
        
        {/* Title + Subtitle */}
        <View style={styles.titleContainer}>
          <Text style={[styles.title, { color: colors.onBackground }]}>Forgot Password?</Text>
          <Text style={[styles.subtitle, { color: colors.onBackground }]}>
            Enter your email or phone number and we'll send you instructions to reset your password.
          </Text>
        </View>

        {/* Email / Phone */}
        <TextInput
          label="Email or Phone"
          mode="outlined"
          textColor={colors.onBackground} 
          value={contact}
          onChangeText={setContact}
          left={<TextInput.Icon icon="email"    color={contact ? colors.onBackground:colors.onSurface} />}
          style={[styles.input, { backgroundColor: colors.surface }]}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        {/* Reset Password Button */}
        <Button
          mode="contained"
          onPress={handleResetPassword}
          disabled={loading}
          style={[styles.button, { backgroundColor: colors.primary }]}
          labelStyle={{ fontSize: 18 }}
        >
          {loading ? 'Sending...' : 'Send Reset Link'}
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
  titleContainer: {
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  title: { fontSize: 26, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 5, color: '#777' },
  input: { height: 55, marginBottom: 20 },
  button: { height: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  link: { fontSize: 14, textAlign: 'center', marginTop:8  },
});
