import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, Text, StyleSheet } from "react-native";
import { Provider as ReduxProvider, useSelector } from "react-redux";
import { Provider as PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Stack, useRouter, useSegments } from "expo-router";
import store from "../store/provider";
import { useAuth } from "../hooks/useAuth";
import { lightTheme, darkTheme, settings } from "../theme";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";

function AppContent() {
  const isDark = useSelector((state) => state.theme.mode) === "dark";
  const theme = isDark ? darkTheme : lightTheme;

  const { loading, user } = useAuth();
  const router = useRouter();
  const segments = useSegments();
  const [redirected, setRedirected] = useState(false);

  useEffect(() => {
    if (!loading && !redirected) {
      const inAuthRoute = segments[0] === "(auth)";

      if (!user && !inAuthRoute) {
        router.replace("(auth)/signin");
      } else if (user && inAuthRoute) {
        router.replace("(main)/(tabs)dashboard");
      }

      setRedirected(true);
    }
  }, [loading, user, segments]);

  if (loading || !redirected) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={[styles.loadingText, { color: theme.colors.onBackground }]}>Loading...</Text>
      </View>
    );
  }

  return (
    <PaperProvider theme={theme} settings={settings}>
      <SafeAreaProvider>
        <StatusBar style={isDark ? "light" : "dark"} />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(main)" />
        </Stack>
      </SafeAreaProvider>
    </PaperProvider>
  );
}

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ReduxProvider store={store}>
        <AppContent />
      </ReduxProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 10, fontSize: 16 },
});
