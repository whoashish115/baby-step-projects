import React, { useState, useEffect } from "react";
import { View, ScrollView, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { Text, Button, Avatar, Card, useTheme, IconButton } from "react-native-paper";
import Animated, { useSharedValue, useAnimatedStyle, interpolate, Extrapolate } from "react-native-reanimated";
import { useRouter } from "expo-router";
import { getAuth } from "firebase/auth";

const { width } = Dimensions.get("window");
const AVATAR_SIZE_MAX = 120;
const AVATAR_SIZE_MIN = 90;
const AVATAR_SCROLL_DISTANCE = 100;

export default function ProfileScreen() {
  const { colors } = useTheme();
  const auth = getAuth();
  const router = useRouter();
  const scrollY = useSharedValue(0);

  const [user, setUser] = useState(auth.currentUser);

  const onScroll = (event) => {
    scrollY.value = event.nativeEvent.contentOffset.y;
  };

  const avatarAnimatedStyle = useAnimatedStyle(() => ({
    width: interpolate(scrollY.value, [0, AVATAR_SCROLL_DISTANCE], [AVATAR_SIZE_MAX, AVATAR_SIZE_MIN], Extrapolate.CLAMP),
    height: interpolate(scrollY.value, [0, AVATAR_SCROLL_DISTANCE], [AVATAR_SIZE_MAX, AVATAR_SIZE_MIN], Extrapolate.CLAMP),
    borderRadius: interpolate(scrollY.value, [0, AVATAR_SCROLL_DISTANCE], [AVATAR_SIZE_MAX / 2, AVATAR_SIZE_MIN / 2], Extrapolate.CLAMP),
    transform: [{ translateY: interpolate(scrollY.value, [0, AVATAR_SCROLL_DISTANCE], [0, -20], Extrapolate.CLAMP) }],
  }));

  const optionCards = [
    { label: "Billing & Payment", icon: "credit-card", onPress: () => {} },
    { label: "Support & FAQ", icon: "help-circle", onPress: () => {} },
    { label: "Logout", icon: "logout", onPress: async () => { await auth.signOut(); router.replace("/auth/signin"); } },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        contentContainerStyle={{ paddingTop: 20, paddingBottom: 32, paddingHorizontal: 16 }}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        {/* Avatar + Info */}
        <View style={{ alignItems: "center", marginBottom: 20 }}>
          <Animated.View style={avatarAnimatedStyle}>
            {user?.photoURL ? (
              <Avatar.Image size={AVATAR_SIZE_MAX} source={{ uri: user.photoURL }} />
            ) : (
              <Avatar.Text
                size={AVATAR_SIZE_MAX}
                label={user?.displayName?.split(" ").map(n => n[0]).join("") || "U"}
              />
            )}
          </Animated.View>
          <Text style={[styles.name, { color: colors.onBackground }]}>{user?.displayName}</Text>
          <Text style={[styles.email, { color: colors.onBackground }]}>{user?.email}</Text>
        </View>

        {/* Quick Action Buttons */}
        <View style={styles.buttonRow}>
          <Button
            mode="contained"
            icon="account-edit"
            style={[styles.actionButton, { backgroundColor: colors.primary }]}
            onPress={() => router.push("/profile/edit")}
          >
            Edit Profile
          </Button>
          <Button
            mode="outlined"
            icon="cog"
            style={[styles.actionButton, { borderColor: colors.primary }]}
            textColor={colors.primary}
          >
            Settings
          </Button>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsRow}>
          <Card elevation={0} style={[styles.statsCard, { backgroundColor: colors.surface }]}>
            <Card.Content style={styles.statsContent}>
              <Text style={[styles.statsValue, { color: colors.onBackground }]}>12</Text>
              <Text style={[styles.statsLabel, { color: colors.onSurface }]}>Policies</Text>
            </Card.Content>
          </Card>
          <Card elevation={0} style={[styles.statsCard, { backgroundColor: colors.surface }]}>
            <Card.Content style={styles.statsContent}>
              <Text style={[styles.statsValue, { color: colors.onBackground }]}>34</Text>
              <Text style={[styles.statsLabel, { color: colors.onSurface }]}>Receipts</Text>
            </Card.Content>
          </Card>
          <Card elevation={0} style={[styles.statsCard, { backgroundColor: colors.surface }]}>
            <Card.Content style={styles.statsContent}>
              <Text style={[styles.statsValue, { color: colors.onBackground }]}>$145,500</Text>
              <Text style={[styles.statsLabel, { color: colors.onSurface }]}>Portfolio</Text>
            </Card.Content>
          </Card>
        </View>

        {/* Option Cards */}
        {optionCards.map((option, idx) => (
          <TouchableOpacity key={idx} onPress={option.onPress}>
            <Card elevation={0} style={[styles.optionCard, { backgroundColor: colors.surface }]}>
              <Card.Content style={styles.optionContent}>
                <IconButton icon={option.icon} size={24} iconColor={colors.primary} />
                <Text style={[styles.optionLabel, { color: colors.onBackground }]}>{option.label}</Text>
              </Card.Content>
            </Card>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  name: { fontSize: 22, fontWeight: "700", marginTop: 8 },
  email: { fontSize: 14, fontWeight: "500", marginTop: 4 },
  buttonRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8, flexWrap: "wrap" },
  actionButton: { flex: 1, marginHorizontal: 4, marginBottom: 8, borderRadius: 30 },
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  statsCard: { flex: 1, marginHorizontal: 4, borderRadius: 16, elevation: 2 },
  statsContent: { alignItems: "center" },
  statsValue: { fontSize: 20, fontWeight: "700" },
  statsLabel: { fontSize: 12, marginTop: 4 },
  optionCard: { borderRadius: 16, marginBottom: 8 },
  optionContent: { flexDirection: "row", alignItems: "center" },
  optionLabel: { fontSize: 16, fontWeight: "500", marginLeft: 8 },
});
