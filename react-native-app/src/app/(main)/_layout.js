import { Drawer } from "expo-router/drawer";
import { View, TouchableOpacity } from "react-native";
import { Appbar,Avatar,Text,  useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from "@react-navigation/drawer";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import {withOpacity} from "../../utils/colorUtils"
import {useAuth} from "../../hooks/useAuth"
export default function MainLayout() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const {user,signout} = useAuth()
  const router = useRouter()
  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <Drawer
        screenOptions={{
          headerShown: true,
          drawerStyle: { backgroundColor: theme.colors.surface },
          drawerContentContainerStyle: {
            marginTop: insets.top,
            backgroundColor: theme.colors.surface,
          },
          drawerActiveTintColor: theme.colors.primary,
          drawerInactiveTintColor: theme.colors.onSurface,
          drawerActiveBackgroundColor: theme.colors.primaryContainer,
          drawerInactiveBackgroundColor: "transparent",
        
          sceneContainerStyle: { backgroundColor: theme.colors.background },
          overlayColor: "rgba(0,0,0,0.4)",
           headerStyle: {
          elevation: 0,
           borderBottomWidth: 1,
          borderBottomColor: theme.colors.outline,
          backgroundColor:theme.colors.surface,
        },
        headerTitleStyle:{
          color:theme.colors.onBackground
        },
        headerTintColor: theme.colors.onBackground,
        headerRightContainerStyle: {
          paddingHorizontal: 8,
 color:theme.colors.onBackground
        },
        headerLeftContainerStyle:{
 color:theme.colors.onBackground
        },
          drawerHideStatusBarOnOpen: true,
            headerRight: () => {
          const router = useRouter();
          return (
            <>
              <Appbar.Action
                icon="bell-outline"
                 color={theme.colors.onBackground}
                style={{ marginRight: 0}}
                onPress={() => router.push("/notifications")}
              />
              <Appbar.Action
                icon="account-outline"
                 color={theme.colors.onBackground}
                onPress={() => router.push("/profile")}
              />
            </>
          );
        },
        }}
        drawerContent={(props) => (
          <DrawerContentScrollView
            {...props}
            style={{ backgroundColor: theme.colors.surface }}
            contentContainerStyle={{ paddingBottom: 20 }}
          >
            {/* ---------- TOP CLOSE BUTTON ---------- */}
            <View
              style={{
                width: "100%",
                alignItems: "flex-end",
                paddingHorizontal: 20,
              }}
            >
              <TouchableOpacity
                onPress={() => props.navigation.closeDrawer()}
                style={{
                  padding: 8,
                }}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={26}
                  color={theme.colors.onSurface}
                />
              </TouchableOpacity>
            </View>

            {/* ---------- BIG AVATAR ---------- */}
            <View
              style={{
                alignItems: "center",
                paddingBottom: 30,
                marginBottom: 10,
              }}
            >
  {user &&user.photoURL ? <Avatar.Image size={120} source={{ uri: user.photoURL }} /> : <Avatar.Text size={120} label={user?.displayName?.split(" ").map(n => n[0]).join("") || "U"} />}
              <Text
                style={{
                  marginTop: 12,
                  fontSize: 20,
                  fontWeight: "700",
                  color: theme.colors.onBackground,
                }}
              >
               {user?.displayName || "User"}
              </Text>

              <Text
                style={{
                  marginTop: 2,
                  fontSize: 14,
                  color: theme.colors.onSurfaceVariant,
                }}
              >
               {user?.email}
              </Text>
            </View>

           <View style={{ paddingLeft: 4 }}>
{props.state.routes.map((route, index) => {
  const focused = index === props.state.index;
  const color = focused
    ? theme.colors.primary
    : theme.colors.onBackground;

  return (
 route.name !='profile/edit'&&   <DrawerItem
      key={route.key}
      label={props.descriptors[route.key].options.title || route.name}
      focused={focused}
      icon={({ size }) =>
        props.descriptors[route.key].options.drawerIcon?.({
          color,
          size,
        })
      }
      onPress={() => props.navigation.navigate(route.name)}
      labelStyle={{
        fontSize: 16,
        fontWeight: "600",
        color,
      }}
      style={{
        marginVertical: 3,
        borderTopLeftRadius: focused ?4:0,
        borderBottomLeftRadius: focused ?4:0,
        borderLeftWidth: focused ? 8 : 0,
        borderLeftColor: color, // <-- MAGIC HERE
        backgroundColor: focused
          ? withOpacity(theme.colors.primary, 0.1)
          :'transparent',
      }}
    />
  );
})}
</View>
  <DrawerItem
              label="Logout"
              icon={({ size }) => <MaterialCommunityIcons name="logout" size={size} color={theme.colors.error} />}
              onPress={async () => {
                await signout(); // ← useAuth logout
                router.replace("/(auth)/signin"); // redirect to login
              }}
              labelStyle={{ fontSize: 16, fontWeight: "600", color: theme.colors.error }}
              style={{ marginTop: 10 }}
            />
          </DrawerContentScrollView>
        )}
      >
        <Drawer.Screen name="(tabs)" options={{ title: "Home" , drawerIcon: ({ color, size }) => (
      <MaterialCommunityIcons name="home-outline" size={size} color={color} />
    ),}} />
        <Drawer.Screen name="profile/index" options={{ title: "Profile" , drawerIcon: ({ color, size }) => (
      <MaterialCommunityIcons name="account-outline" size={size} color={color} />
    ),}} />
        <Drawer.Screen name="settings" options={{ title: "Settings" , drawerIcon: ({ color, size }) => (
      <MaterialCommunityIcons name="cog-outline" size={size} color={color} />
    ),}} />

       <Drawer.Screen
  name="help"
  options={{
    title: "Help & Support",
    drawerIcon: ({ color, size }) => (
      <MaterialCommunityIcons name="help-circle-outline" size={size} color={color} />
    ),
  }}
/>

<Drawer.Screen
  name="aboutus"
  options={{
    title: "About Us",
    drawerIcon: ({ color, size }) => (
      <MaterialCommunityIcons name="information-outline" size={size} color={color} />
    ),
  }}
/>

<Drawer.Screen
  name="feedback"
  options={{
    title: "Feedback",
    drawerIcon: ({ color, size }) => (
      <MaterialCommunityIcons name="chat-outline" size={size} color={color} />
    ),
  }}
/>

      </Drawer>
    </View>
  );
}
