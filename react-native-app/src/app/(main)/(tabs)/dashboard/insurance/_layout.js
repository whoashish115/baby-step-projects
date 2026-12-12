import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Stack } from "expo-router";
import { useTheme } from "react-native-paper";

export default function DashboardStackLayout() {
  const { colors } = useTheme();
  const tabBarHeight = useBottomTabBarHeight();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.primary,
        headerShown:false,
        headerTitleStyle: { fontWeight: "bold" },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: "Insurances" }}
      />
      <Stack.Screen
        name="add"
        options={{ title: "Add Insurance" }}
      />
      <Stack.Screen
        name="edit"
        options={{ title: "Edit Insurance" }}
      />
    </Stack>
  );
}
