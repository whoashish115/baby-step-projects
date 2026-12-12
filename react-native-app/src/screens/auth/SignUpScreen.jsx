import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet, Alert, Image, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { Text, Button, TextInput, useTheme, IconButton } from 'react-native-paper';
import { useAuth } from "../../hooks/useAuth";
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function SignUpScreen() {
  const { colors } = useTheme();
  const { signup, loading, error, clearError, user } = useAuth();
  const [displayName, setDisplayName] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  const [typingPassword, setTypingPassword] = useState(false);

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

  const checkPasswordStrength = (pass) => {
    if (pass.length === 0) {
      setPasswordStrength('');
    } else if (pass.length < 6) {
      setPasswordStrength('Weak');
    } else if (pass.match(/(?=.*[0-9])(?=.*[A-Z])(?=.*[a-z])(?=.*[^A-Za-z0-9])/)) {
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

  const handleRegister = async () => {
    if (!displayName || !contact || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    if (!isPasswordValid()) {
      Alert.alert(
        'Error',
        'Password must be at least 6 characters, include uppercase, number, and special character.'
      );
      return;
    }

    const result = await signup(contact, password, displayName);

    if (!result.success) {
      Alert.alert('Signup Failed', result.error);
    }
  };

  // Check individual password rules
  const hasCapital = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const minLength = password.length >= 6;

  return (
    <KeyboardAvoidingView
  style={{ flex: 1 }}
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 20} // adjust as needed
>

  <ScrollView
    contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
    keyboardShouldPersistTaps="handled"
  >
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      
      {/* Company Logo (commented out if not available) */}
      {/* <Image source={require('../../assets/logo.png')} style={styles.logo} /> */}

      {/* Title + Subtitle on left */}
      <View style={styles.titleContainer}>
        <Text style={[styles.title, { color: colors.onBackground }]}>Create Account</Text>
        <Text style={[styles.subtitle, { color: colors.onBackground }]}>
          Fill in your details to sign up
        </Text>
      </View>

      {/* Full Name */}
      <TextInput
        label="Full Name"
        mode="outlined"
          textColor={colors.onBackground} 
        value={displayName}
        onChangeText={setDisplayName}
        left={<TextInput.Icon icon="account"   color={displayName ? colors.onBackground:colors.onSurface} />}
        style={[styles.input, { backgroundColor: colors.surface}]}
      />

      {/* Email or Phone */}
      <TextInput
        label="Email or Phone"
          textColor={colors.onBackground} 
        mode="outlined"
        value={contact}
        onChangeText={setContact}
        left={<TextInput.Icon icon="email"  color={contact ? colors.onBackground:colors.onSurface}/>}
        keyboardType="email-address"
        autoCapitalize="none"
        style={[styles.input, { backgroundColor: colors.surface }]}
      />

      {/* Password */}
      <TextInput
        label="Password"
        mode="outlined"
          textColor={colors.onBackground} 
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          setTypingPassword(text.length > 0);
          checkPasswordStrength(text);
        }}
        secureTextEntry={!showPassword}
        left={<TextInput.Icon icon="lock"  color={password ? colors.onBackground:colors.onSurface}/>}
        right={
          <TextInput.Icon
            icon={showPassword ? 'eye-off' : 'eye'}
          color={password ? colors.onBackground:colors.onSurface}
            onPress={() => setShowPassword(!showPassword)}
          />
        }
        style={[styles.input, { backgroundColor: colors.surface }]}
      />

      {/* Password Info & Strength (only while typing) */}
      {typingPassword && (
        <View style={styles.passwordInfo}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.passwordRule,{color:colors.onBackground}]}>
              {minLength ? <MaterialCommunityIcons size={18} name="check"/> :  <MaterialCommunityIcons size={18}  name="check"/> } At least 6 characters
            </Text>
            <Text style={[styles.passwordRule,{color:colors.onBackground}]}>
              {hasCapital ? <MaterialCommunityIcons size={18} name="check"/> :  <MaterialCommunityIcons size={18}  name="check"/> } One uppercase letter
            </Text>
            <Text style={[styles.passwordRule,{color:colors.onBackground}]}>
              {hasNumber ? <MaterialCommunityIcons size={18}  name="check"/> : <MaterialCommunityIcons size={18}  name="check"/> } One number
            </Text>
            <Text style={[styles.passwordRule,{color:colors.onBackground}]}>
              {hasSpecial ? <MaterialCommunityIcons size={18}  name="check"/> :  <MaterialCommunityIcons size={18}  name="check"/> } One special character
            </Text>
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
        left={<TextInput.Icon icon="lock-check"  color={confirmPassword ? colors.onBackground:colors.onSurface}/>}
        right={
          <TextInput.Icon
            icon={showConfirmPassword ? 'eye-off' : 'eye'} color={confirmPassword ? colors.onBackground:colors.onSurface}
            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
          />
        }
        style={[styles.input, { backgroundColor: colors.surface }]}
      />

      {/* Sign In TextButton */}
      <TouchableOpacity onPress={() => router.push('(auth)/signin')}>
        <Text style={[styles.signInLink, { color: colors.onSurface }]}>
          Already have an account? Sign In
        </Text>
      </TouchableOpacity>

      {/* Signup Button */}
      <Button
        mode="contained"
        onPress={handleRegister}
        textColor={colors.onPrimary}
        style={[styles.button, { backgroundColor: colors.primary }]}
        labelStyle={{ fontSize: 18 }}
        backgroundColor={colors.primary}
      >
        {loading ? 'Creating Account...' : 'Signup'}
      </Button>
    </View>
    </ScrollView>
</KeyboardAvoidingView>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 10,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  titleContainer: {
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 5,
    color: '#777',
  },
  input: {
    height: 55,
    marginBottom: 10,
  },
  passwordInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10,
    marginBottom: 10,
    alignItems: 'start',
  },
  passwordRule: {
    fontSize: 14,
    marginBottom: 3,
  },
  signInLink: {
    textAlign: 'right',
    fontSize: 14,
    marginBottom: 16,
    marginTop:8,
  },
  button: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
