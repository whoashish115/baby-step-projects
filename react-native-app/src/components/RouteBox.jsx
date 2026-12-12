import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useSegments, useRouter } from "expo-router";
import { useTheme } from "react-native-paper";
import { withOpacity } from "../utils/colorUtils";
import { MaterialIcons } from "@expo/vector-icons";

export default function RouteBox() {
  const { colors } = useTheme();
  const segments = useSegments();
  const router = useRouter();
  const styles = useStyleSheet({ colors });

  const crumbs = segments.slice(2);
  const buildPath = (index) => {
    const pathSegments = segments.slice(0, index + 3); 
    return "/" + pathSegments.join("/");
  };

  return (
    <View style={styles.greetingContainer}>
      <View style={styles.greetingTitle}>
        {crumbs.map((segment, index) => (
          <View key={index} style={styles.crumbItem}>
            <TouchableOpacity
              onPress={() => router.push(buildPath(index))}
              activeOpacity={0.6}
            >
              <Text style={styles.breadCrumb}>{segment}</Text>
            </TouchableOpacity>
            {index < crumbs.length - 1 && (
              <MaterialIcons
                name="chevron-right"
                size={20}
                color={withOpacity(colors.onBackground, 0.6)}
              />
            )}
          </View>
        ))}
      </View>
    </View>
  );
}

const useStyleSheet = ({ colors }) =>
  StyleSheet.create({
    greetingContainer: {
      backgroundColor: colors.surface,
      paddingHorizontal: 16,
      height: 40,
    paddingBottom:4,

    },
    greetingTitle: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    crumbItem: {
      flexDirection: "row",
      alignItems: "center",
    },
    breadCrumb: {
      fontSize: 15,
      textTransform: "capitalize",
      color: withOpacity(colors.onBackground, 0.6),
    },
  });
