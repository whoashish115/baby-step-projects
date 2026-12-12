import React, { useState } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import {
  Text,
  Card,
  FAB,
  useTheme,
  Button,
  IconButton,
} from "react-native-paper";
import RouteBox from "../../../components/RouteBox";
import { LinearGradient } from "expo-linear-gradient";
import { withOpacity } from "../../../utils/colorUtils";
import { router } from "expo-router";

export default function InsuranceScreen() {
  const { colors } = useTheme();
  const [insuranceList, setInsuranceList] = useState([
    {
      id: "1",
      name: "Car Insurance",
      provider: "ABC Insurance",
      expiry: "2026-01-01",
    },
    {
      id: "2",
      name: "Health Insurance",
      provider: "HealthPlus",
      expiry: "2025-06-15",
    },
    {
      id: "3",
      name: "Home Insurance",
      provider: "SafeHome",
      expiry: "2025-12-31",
    },
    {
      id: "4",
      name: "Travel Insurance",
      provider: "TravelSafe",
      expiry: "2026-03-20",
    },
  ]);

  const renderItem = ({ item }) => (
    <Card
      elevation={0}
      style={[styles.card, { backgroundColor: colors.surface }]}
    >
      <Card.Content>
        <Text style={[styles.cardTitle, { color: colors.primary }]}>
          {item.name}
        </Text>
        <Text style={{ color: colors.onSurface }}>
          Provider: {item.provider}
        </Text>
        <Text style={{ color: colors.onSurface }}>Expiry: {item.expiry}</Text>
      </Card.Content>
    </Card>
  );

  const handleAddInsurance = () => {router.push('(main)/(tabs)/dashboard/insurance/add')};
  const handleFilter = () => alert("Filter clicked!");
  const handleToggleView = () => alert("Toggle Table/List clicked!");

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>

        <View style={[styles.header, { backgroundColor: colors.surface }]}>
          <Text style={[styles.headerTitle, { color: colors.onBackground }]}>
            Insurance
          </Text>
          <View style={styles.actions}>
            <IconButton
              icon="filter-variant"
              size={24}
              iconColor={colors.onBackground}
              onPress={handleFilter}
              style={{marginRight:0}}
            />
            <IconButton   iconColor={colors.onBackground} icon="table" style={{marginRight:0}} size={24} onPress={handleToggleView} />
          </View>
        </View>
      <RouteBox />

        <FlatList
          data={insuranceList}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
        />
      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={handleAddInsurance}
        color={colors.onPrimary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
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
  listContainer: {
    padding: 16,
    paddingBottom: 80, // space for FAB
  },
  card: {
    marginBottom: 12,
    borderRadius: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  fab: {
    position: "absolute",
    right: 16,
    bottom: 16,
    borderRadius: 28,
    elevation: 4,
  },
});
