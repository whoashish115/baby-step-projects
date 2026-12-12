import React, { useState } from "react";
import { View, StyleSheet, Alert, TouchableOpacity } from "react-native";
import { Text, Button, Avatar, TextInput, useTheme } from "react-native-paper";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { getAuth, updateProfile, updateEmail } from "firebase/auth";

// Replace this function with Cloudinary uploader
const uploadToCloudinary = async (uri) => {
  try {
    const data = new FormData();
    data.append("file", {
      uri,
      type: "image/jpeg",
      name: "avatar.jpg",
    });
    data.append("upload_preset", "ml_default"); // your preset
    const res = await fetch("https://api.cloudinary.com/v1_1/dxuk0pi7g/image/upload", {
      method: "POST",
      body: data,
    });
    const json = await res.json();
    return json.secure_url;
  } catch (err) {
    console.log("Upload Error:", err);
    throw err;
  }
};

export default function EditProfileScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const auth = getAuth();
  const user = auth.currentUser;

  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [avatar, setAvatar] = useState(user?.photoURL || null);
  const [loading, setLoading] = useState(false);

  const handlePickAvatar = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return Alert.alert("Permission required", "Grant photo access to upload avatar.");
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!result.canceled) setAvatar(result.assets[0].uri);
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      let photoURL = avatar;

      if (avatar && !avatar.startsWith("https://")) {
        photoURL = await uploadToCloudinary(avatar);
      }

      await updateProfile(user, { displayName, photoURL });
      if (email !== user.email) await updateEmail(user, email);

      Alert.alert("Success", "Profile updated!");
      router.back();
    } catch (err) {
      console.log(err);
      Alert.alert("Error", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TouchableOpacity onPress={handlePickAvatar} style={{ alignSelf: "center", marginBottom: 16 }}>
        {avatar ? <Avatar.Image size={120} source={{ uri: avatar }} /> : <Avatar.Text size={120} label={displayName?.split(" ").map(n => n[0]).join("") || "U"} />}
        <Text style={{ textAlign: "center", marginTop: 8, color: colors.primary }}>Change Avatar</Text>
      </TouchableOpacity>

      <TextInput mode="outlined" label="Full Name" value={displayName} onChangeText={setDisplayName} style={{ marginBottom: 16 }} />
      <TextInput  mode="outlined" label="Email" value={email} onChangeText={setEmail} style={{ marginBottom: 16 }} keyboardType="email-address" autoCapitalize="none" />

      <Button mode="contained" onPress={handleSave} loading={loading}>
        Save Changes
      </Button>
      <Button mode="text" onPress={() => router.back()} style={{ marginTop: 8 }}>
        Cancel
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
});
