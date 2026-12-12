import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, Platform, ScrollView, KeyboardAvoidingView } from 'react-native';
import { Text, TextInput, Button, useTheme } from 'react-native-paper';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'expo-router';
import { AntDesign } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function SignInScreen() {
  const { colors } = useTheme();
  const { signin, signinWithGoogle, loading, error, clearError, user } = useAuth();
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
      clearError();
    }
  }, [error]);

  useEffect(() => {
    if (user) {
      router.replace('(main)/dashboard');
    }
  }, [user]);

  const handleLogin = async () => {
    if (!contact || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const result = await signin(contact, password);
    if (!result.success) return;
  };

  const handleGoogleSignIn = async () => {
    const result = await signinWithGoogle();
    if (!result.success) return;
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
  <Text style={[styles.title, { color: colors.onBackground }]}>
    Welcome Back!
  </Text>
  <Text style={[styles.subtitle, { color: colors.onBackground }]}>
    Access your personalized dashboard, track your activities, manage settings, and stay updated with all your notifications.
  </Text>
</View>
        {/* Email / Phone */}
        <TextInput
          label="Email or Phone"
          mode="outlined"
          value={contact}  
          textColor={colors.onBackground} 
          onChangeText={setContact}
          left={<TextInput.Icon icon="email"  color={contact ? colors.onBackground:colors.onSurface}  />}
          style={[styles.input, { backgroundColor: colors.surface }]}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        {/* Password */}
        <TextInput
          label="Password"
          mode="outlined"
          textColor={colors.onBackground} 
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          left={<TextInput.Icon icon="lock"   color={password ? colors.onBackground:colors.onSurface} />}
          right={
            <TextInput.Icon  color={password ? colors.onBackground:colors.onSurface} 
              icon={showPassword ? 'eye-off' : 'eye'}
              onPress={() => setShowPassword(!showPassword)}
            />
          }
          style={[styles.input, { backgroundColor: colors.surface }]}
        />

        {/* Forgot Password + Sign Up side by side */}
        <View style={styles.rowLinks}>
          <TouchableOpacity onPress={() => router.push('(auth)/forgotpassword')}>
            <Text style={[styles.link, { color: colors.onSurface }]}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('(auth)/signup')}>
            <Text style={[styles.link, { color: colors.onSurface }]}>{"Don't have an account?"} Sign Up</Text>
          </TouchableOpacity>
        </View>

        {/* Sign In Button */}
        <Button
          mode="contained"
          onPress={handleLogin}
          disabled={loading}
          style={[styles.button, { backgroundColor: colors.primary }]}
          labelStyle={{ fontSize: 18 }}
        >
          {loading ? 'Signing In...' : 'Sign In'}
        </Button>

        {/* OR Divider */}
        <View style={styles.dividerContainer}>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <Text style={[styles.dividerText, { color: colors.onBackground }]}>OR</Text>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
        </View>

        {/* Google Sign-In with Gradient */}
        <TouchableOpacity onPress={handleGoogleSignIn} disabled={loading}>
          <LinearGradient        colors={[colors.primary, colors.secondary]} 
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.googleButton}
          >
            <AntDesign name="google" size={20} color="#fff" style={styles.googleIcon} />
            <Text style={[styles.googleButtonText, { color: '#fff' }]}>
              {loading ? 'Signing In...' : 'Sign in with Google'}
            </Text>
          </LinearGradient>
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
  input: { height: 55, marginBottom: 15 },
  button: { height: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  rowLinks: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15, marginHorizontal:8 },
  link: { fontSize: 14 },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  divider: { flex: 1, height: 1 },
  dividerText: { marginHorizontal: 10, fontSize: 14, opacity: 0.7 },
  googleButton: { height: 50, borderRadius: 30, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  googleIcon: { marginRight: 10 },
  googleButtonText: { fontSize: 16, fontWeight: '600' },
});
