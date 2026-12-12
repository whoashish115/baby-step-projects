import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Stack } from "expo-router";
import { useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DashboardStackLayout() {
  const { colors } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerTintColor: colors.primary,
        headerShown:false,
        headerTitleStyle: { fontWeight: "bold" },
        contentStyle: { backgroundColor: colors.background },
        headerShadowVisible:false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: "Main" }}
      />
      <Stack.Screen
        name="warranty"
        options={{ title: "Warranty" }}
      />
      <Stack.Screen
        name="insurance"
        options={{ title: "Insurance" }}
      />
      <Stack.Screen
        name="stock"
        options={{ title: "Stocks" }}
      />
      <Stack.Screen
        name="receipt"
        options={{ title: "Receipts" }}
      />
      <Stack.Screen
        name="subscription"
        options={{ title: "Subscriptions" }}
      />
      <Stack.Screen
        name="license"
        options={{ title: "Licenses" }}
      />
      <Stack.Screen
        name="physical"
        options={{ title: "Physical Assets" }}
      />
      <Stack.Screen
        name="digital"
        options={{ title: "Digital Assets" }}
      /> 
    </Stack>

  );
}
