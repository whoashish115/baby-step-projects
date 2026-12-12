import { View, TouchableOpacity, Text, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { useTheme } from 'react-native-paper';

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from "@react-navigation/drawer";
import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "../screens/DashboardScreen";
import AssetsScreen from "../screens/InsuranceAddScreen";
import ProfileScreen from "../screens/ProfileScreen";
import SettingsScreen from "../screens/SettingsScreen";
import SignInScreen from "../screens/auth/SignInScreen";
import SignUpScreen from "../screens/auth/SignUpScreen";
import { withOpacity } from "../utils/colorUtils";
import React, { useEffect } from "react";
import Animated, {
  useSharedValue,
  withSpring,
  useAnimatedStyle,
} from "react-native-reanimated";
import { AntDesign } from "@expo/vector-icons";
import { useAuth } from "../hooks/useAuth";

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

// Icons for Bottom Tabs
const tabIcons = {
  Home: "home",
  Assets: "code-sandbox",
  Profile: "user",
};

// Custom Drawer Content Component
function CustomDrawerContent(props) {
  const { colors } = useTheme();
  const { user, userData, logout } = useAuth();

  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Logout", 
          style: "destructive",
          onPress: async () => {
            const result = await logout();
            if (!result.success) {
              Alert.alert("Error", result.error);
            }
          }
        }
      ]
    );
  };

  const getUserInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U';
  };

  return (
    <DrawerContentScrollView 
      {...props}
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{ flex: 1 }}
    >
      {/* Drawer Header */}
      <View style={[styles.drawerHeader, { backgroundColor: colors.primary }]}>
        <View style={styles.profileContainer}>
          <View style={[styles.avatar, { backgroundColor: colors.background }]}>
            <Text style={[styles.avatarText, { color: colors.primary }]}>
              {userData?.displayName ? getUserInitials(userData.displayName) : 'U'}
            </Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={[styles.userName, { color: colors.background }]}>
              {userData?.displayName || 'User'}
            </Text>
            <Text style={[styles.userEmail, { color: withOpacity(colors.background, 0.8) }]}>
              {user?.email || 'user@example.com'}
            </Text>
          </View>
        </View>
      </View>

      {/* Drawer Items */}
      <View style={{ flex: 1 }}>
        <DrawerItemList {...props} />
        
        {/* Additional Custom Items */}
        <View style={styles.drawerSection}>
          <DrawerItem
            label="Settings"
            icon={({ color, size }) => (
              <AntDesign name="setting" size={size} color={color} />
            )}
            onPress={() => props.navigation.navigate('Settings')}
            labelStyle={{ color: colors.onBackground }}
          />
          <DrawerItem
            label="Logout"
            icon={({ color, size }) => (
              <AntDesign name="logout" size={size} color={color} />
            )}
            onPress={handleLogout}
            labelStyle={{ color: colors.onBackground }}
          />
        </View>
      </View>

      {/* Drawer Footer */}
      <View style={[styles.drawerFooter, { borderTopColor: withOpacity(colors.onBackground, 0.1) }]}>
        <Text style={[styles.footerText, { color: withOpacity(colors.onBackground, 0.6) }]}>
          Version 1.0.0
        </Text>
      </View>
    </DrawerContentScrollView>
  );
}

// Custom Tab Bar Component
function CustomTabBar({ state, descriptors, navigation }) {
  const { colors } = useTheme();
  const tabPosition = useSharedValue(0);

  useEffect(() => {
    // Calculate position based on tab width
    const tabWidth = 100; // Fixed width for each tab
    tabPosition.value = withSpring(state.index * tabWidth, {
      damping: 15,
      stiffness: 150,
    });
  }, [state.index]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: tabPosition.value }],
    };
  });

  return (
    <View style={[styles.tabBarContainer, { backgroundColor: colors.surface }]}>
      <View style={[styles.tabBar, { backgroundColor: colors.surface }]}>
        <Animated.View
          style={[
            styles.activeTabIndicator,
            animatedStyle,
            { backgroundColor: colors.primary }
          ]}
        />
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={styles.tabButton}
            >
              <AntDesign
                name={tabIcons[route.name]}
                size={24}
                color={isFocused ? colors.background : withOpacity(colors.onBackground, 0.6)}
              />
              <Text 
                style={[
                  styles.tabLabel,
                  { 
                    color: isFocused ? colors.background : withOpacity(colors.onBackground, 0.6)
                  }
                ]}
                numberOfLines={1}
              >
                {options.tabBarLabel || route.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

// Tab Navigator Component
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{ 
        headerShown: false,
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          tabBarLabel: "Home",
        }}
      />
      <Tab.Screen 
        name="Assets" 
        component={AssetsScreen}
        options={{
          tabBarLabel: "Assets",
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          tabBarLabel: "Profile",
        }}
      />
    </Tab.Navigator>
  );
}

// Drawer Navigator Component
function DrawerNavigator() {
  const theme = useTheme();

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: theme.colors.background,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        drawerStyle: {
          backgroundColor: theme.colors.background,
        },
        drawerLabelStyle: {
          color: theme.colors.onBackground,
          fontSize: 16,
        },
        drawerActiveBackgroundColor: withOpacity(theme.colors.primary, 0.1),
        drawerActiveTintColor: theme.colors.primary,
      }}
    >
      <Drawer.Screen 
        name="MainTabs" 
        component={TabNavigator}
        options={{
          title: "Dashboard",
          drawerIcon: ({ color, size }) => (
            <AntDesign name="home" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <AntDesign name="setting" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

// Auth Stack Component
function AuthStack() {
  const theme = useTheme();

  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false,
        cardStyle: { backgroundColor: theme.colors.background }
      }}
    >
      <Stack.Screen name="Login" component={SignInScreen} />
      <Stack.Screen name="Register" component={SignUpScreen} />
    </Stack.Navigator>
  );
}

// Main Navigation Component
export default function Navigation({ theme }) {
  const { user, loading, initializeAuthListener } = useAuth();
  
  useEffect(() => {
    initializeAuthListener();
  }, [initializeAuthListener]);

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={[styles.loadingText, { color: theme.colors.onBackground }]}>
          Loading...
        </Text>
      </View>
    );
  }

  return (
    <NavigationContainer theme={theme}>
      {/* {user ? <DrawerNavigator /> : <AuthStack />} */}
      <DrawerNavigator />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: 'transparent',
  },
  tabBar: {
    flexDirection: 'row',
    borderRadius: 30,
    paddingVertical: 8,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    minHeight: 60,
  },
  activeTabIndicator: {
    position: 'absolute',
    width: '33.333%',
    height: '100%',
    borderRadius: 30,
    top: 0,
    left: 0,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    zIndex: 1,
  },
  tabLabel: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },

  // Drawer Styles
  drawerHeader: {
    padding: 20,
    paddingTop: 40,
    paddingBottom: 30,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
  },
  drawerSection: {
    marginTop: 20,
  },
  drawerFooter: {
    padding: 20,
    borderTopWidth: 1,
  },
  footerText: {
    fontSize: 12,
    textAlign: 'center',
  },

  // Loading Styles
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },
});