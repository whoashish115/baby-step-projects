import React, { useState } from "react";
import { View, FlatList, StyleSheet, Image, Pressable } from "react-native";
import { Text, Button, IconButton, useTheme, FAB } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import RouteBox from "../../../components/RouteBox";
import { useRouter } from "expo-router";

export default function ReceiptListScreen({ navigation }) {
  const { colors } = useTheme();
  const styles = useStyleSheet(colors);
const router = useRouter()
  // Sample receipts data
  const [receipts, setReceipts] = useState([
    {
      id: "1",
      title: "Amazon Purchase",
      date: "2025-11-21",
      amount: "$120.50",
      media: [
        { type: "image", uri: "https://via.placeholder.com/100" },
        { type: "video", uri: "https://www.w3schools.com/html/mov_bbb.mp4" },
      ],
    },
    {
      id: "2",
      title: "Grocery Bill",
      date: "2025-11-20",
      amount: "$45.75",
      media: [{ type: "image", uri: "https://via.placeholder.com/100" }],
    },
  ]);
  const handleAddReceipt = () => {router.push('(main)/(tabs)/dashboard/receipt/add')};

  const renderReceipt = ({ item }) => (
    <View style={styles.receiptCard}>
      <View style={styles.receiptHeader}>
        <Text style={styles.receiptTitle}>{item.title}</Text>
        <IconButton
          icon="pencil"
          size={20}
          iconColor={colors.primary}
          onPress={() => console.log("Edit receipt", item.id)}
        />
      </View>
      <Text style={styles.receiptInfo}>Date: {item.date}</Text>
      <Text style={styles.receiptInfo}>Amount: {item.amount}</Text>
      <View style={styles.mediaRow}>
        {item.media.map((m, index) => (
          <View key={index} style={styles.mediaItem}>
            {m.type === "image" ? (
              <Image source={{ uri: m.uri }} style={styles.mediaImage} />
            ) : (
              <View style={styles.videoPlaceholder}>
                <MaterialCommunityIcons name="video" size={40} color={colors.onSurface} />
                <Text style={styles.videoText}>Video</Text>
              </View>
            )}
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      
        <View style={[styles.header, { backgroundColor: colors.surface }]}>
          <Text style={[styles.headerTitle, { color: colors.onBackground }]}>
            Receipt
          </Text>
          <View style={styles.actions}>
            <IconButton
              icon="filter-variant"
              size={24}
              iconColor={colors.onBackground}
              style={{marginRight:0}}
            />
            <IconButton   iconColor={colors.onBackground} icon="table" style={{marginRight:0}} size={24}  />
          </View>
        </View>
      <RouteBox />
      <FlatList
        data={receipts}
        keyExtractor={(item) => item.id}
        renderItem={renderReceipt}
        contentContainerStyle={{ paddingBottom: 100, padding:16 }}
      />

      <FAB
        style={styles.fab}
        icon="plus"
        color={colors.onPrimary}
        onPress={handleAddReceipt}
      />
    </View>
  );
}

const useStyleSheet = (colors) =>
  StyleSheet.create({
     header: {
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  actions: {
    flexDirection: "row",
  },
  container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    receiptCard: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
    },
    receiptHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      
    },
    receiptTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.onBackground,
    },
    receiptInfo: {
      fontSize: 14,
      color: colors.onSurface,
      marginTop: 4,
    },
    mediaRow: {
      flexDirection: "row",
      marginTop: 8,
      flexWrap: "wrap",
    },
    mediaItem: {
      marginRight: 8,
      marginBottom: 8,
      width: 80,
      height: 80,
      borderRadius: 8,
      overflow: "hidden",
      backgroundColor: "#eee",
      justifyContent: "center",
      alignItems: "center",
    },
    mediaImage: {
      width: "100%",
      height: "100%",
    },
    videoPlaceholder: {
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      height: "100%",
      backgroundColor: "#ccc",
    },
    videoText: {
      fontSize: 10,
      color: colors.onSurface,
      marginTop: 4,
    },
    fab: {
      position: "absolute",
      right: 16,
      bottom: 16,
      backgroundColor: colors.primary,
    },
  });
