// screens/SettingsScreen.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from "react-redux";
import { setTheme } from "../store/reducers/themeReducer";
import { Picker } from '@react-native-picker/picker';
import { useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

export default function SettingsScreen() {
  const { colors } = useTheme();
  const theme = useSelector((state) => state.theme.mode); // "light" | "dark" | "system"
  const dispatch = useDispatch();

  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [language, setLanguage] = React.useState('en');

  return (
    <SafeAreaView flex={1} edges={['bottom']}>
         <LinearGradient flex={1}
                   colors={[colors.surface, colors.background]}
                 >
        <ScrollView style={[styles.container]}>

      {/* Preferences Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.onBackground }]}>Preferences</Text>
        
        {/* Theme Selection */}
        <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
          <Text style={[styles.settingLabel, { color: colors.onBackground }]}>Theme</Text>
          <Picker
            selectedValue={theme}
            style={{ width: 150, color: colors.onBackground }}
            onValueChange={(itemValue) => dispatch(setTheme(itemValue))}
            dropdownIconColor={colors.onBackground}
          >
            <Picker.Item label="Light" value="light" />
            <Picker.Item label="Dark" value="dark" />
            <Picker.Item label="System" value="system" />
          </Picker>
        </View>

        {/* Notifications */}
        <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
          <Text style={[styles.settingLabel, { color: colors.onBackground }]}>Notifications</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: '#767577', true: colors.primary }}
            thumbColor={notificationsEnabled ? colors.secondary : '#f4f3f4'}
          />
        </View>

        {/* Language Selection */}
        <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
          <Text style={[styles.settingLabel, { color: colors.onBackground }]}>Language</Text>
          <Picker
            selectedValue={language}
            style={{ width: 150, color: colors.onBackground }}
            onValueChange={setLanguage}
            dropdownIconColor={colors.onBackground}
          >
            <Picker.Item label="English" value="en" />
            <Picker.Item label="Spanish" value="es" />
            <Picker.Item label="French" value="fr" />
            <Picker.Item label="Hindi" value="hi" />
          </Picker>
        </View>

        {/* Privacy Toggle */}
        <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
          <Text style={[styles.settingLabel, { color: colors.onBackground }]}>Privacy Mode</Text>
          <Switch
            value={true}
            onValueChange={() => {}}
            trackColor={{ false: '#767577', true: colors.primary, paddingVertical:0 }}
            thumbColor={colors.secondary}
          />

        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.onBackground }]}>Account</Text>

        <TouchableOpacity style={[styles.settingItem, { borderBottomColor: colors.border }]}>
          <Text style={[styles.settingLabel, { color: colors.onBackground }]}>Change Password</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.settingItem, { borderBottomColor: colors.border }]}>
          <Text style={[styles.settingLabel, { color: colors.onBackground }]}>Linked Accounts</Text>
        </TouchableOpacity>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.onBackground }]}>About</Text>

        <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
          <Text style={[styles.settingLabel, { color: colors.onBackground }]}>Version</Text>
          <Text style={[styles.settingValue, { color: colors.onBackground }]}>1.0.0</Text>
        </View>

        <TouchableOpacity style={[styles.settingItem, { borderBottomColor: colors.border }]}>
          <Text style={[styles.settingLabel, { color: colors.onBackground }]}>Support</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.settingItem, { borderBottomColor: colors.border, borderBottomWidth:0 }]}>
          <Text style={[styles.settingLabel, { color: colors.onBackground }]}>Terms & Privacy</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
    </LinearGradient>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  section: { marginTop: 20 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 20,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomWidth: 1,
  },
  settingLabel: { fontSize: 16 },
  settingValue: { fontSize: 16 },
});
