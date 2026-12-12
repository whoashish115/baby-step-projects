import React, { useState } from "react";
import {
  View,
  FlatList,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import {
  Text,
  Card,
  Avatar,
  FAB,
  Divider,
  useTheme,
} from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LineChart, BarChart, PieChart } from "react-native-chart-kit";
import { LinearGradient } from "expo-linear-gradient";

const SCREEN_WIDTH = Dimensions.get("window").width;

export default function AdvancedAssetsScreen() {
  const { colors } = useTheme();

  const [assets, setAssets] = useState([
    { id: "1", name: "Apple Stocks", type: "Stock", value: 12000 },
    { id: "2", name: "Tesla Stocks", type: "Stock", value: 9000 },
    { id: "3", name: "Bank Account", type: "Cash", value: 5000 },
    { id: "4", name: "Gold", type: "Commodity", value: 7000 },
    { id: "5", name: "Crypto Wallet", type: "Crypto", value: 4000 },
  ]);

  const totalAssets = assets.reduce((sum, a) => sum + a.value, 0);
  const recentAssets = assets.slice(0, 3);
  const highestAsset = assets.reduce((prev, curr) =>
    prev.value > curr.value ? prev : curr
  );

  // Charts data
  const pieData = assets.map((a, idx) => ({
    name: a.name,
    population: a.value,
    color: ["#6200ee", "#03dac6", "#fbbc04", "#ff0266", "#018786"][idx],
    legendFontColor: colors.onBackground,
    legendFontSize: 12,
  }));

  const barLabels = assets.map((a) => a.name);
  const barValues = assets.map((a) => a.value);

  const typeTotals = assets.reduce((acc, asset) => {
    acc[asset.type] = (acc[asset.type] || 0) + asset.value;
    return acc;
  }, {});

  const assetTypes = Object.keys(typeTotals);
  const donutData = assetTypes.map((t, idx) => ({
    name: t,
    population: typeTotals[t],
    color: ["#6200ee", "#03dac6", "#fbbc04", "#ff0266", "#018786"][idx],
    legendFontColor: colors.onBackground,
    legendFontSize: 12,
  }));

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
     <LinearGradient
                colors={[colors.surface, colors.background]}
            >
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* PAGE HEADER */}
        <View style={{ padding: 16 }}>
          <Text
            style={{ fontSize: 22, fontWeight: "700", color: colors.onBackground }}
          >
            My Assets
          </Text>
          <Text style={{ fontSize: 14, color: colors.onBackground, marginTop: 4 }}>
            Overview of all your investments, cash, commodities, and crypto
          </Text>
        </View>

        {/* SUMMARY CARDS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ paddingHorizontal: 12 }}
        >
          {[
            { title: "Total Assets", value: `$${totalAssets.toLocaleString()}`, bg: colors.primary, fg: colors.onPrimary },
            { title: "Highest Asset", value: highestAsset.name, bg: colors.secondaryContainer, fg: colors.onSecondaryContainer },
            { title: "Cash Total", value: `$${typeTotals.Cash || 0}`, bg: "#03dac6", fg: "#000" },
            { title: "Crypto Total", value: `$${typeTotals.Crypto || 0}`, bg: "#ff0266", fg: "#fff" },
            { title: "Commodity Total", value: `$${typeTotals.Commodity || 0}`, bg: "#fbbc04", fg: "#000" },
          ].map((card, idx) => (
            <Card elevation={0} key={idx} style={[styles.summaryCard, { backgroundColor: card.bg }]}>
              <Card.Content style={styles.cardContent}>
                <View>
                  <Text style={{ color: card.fg, fontWeight: "700" }}>{card.title}</Text>
                  <Text style={{ color: card.fg, fontSize: 18, marginTop: 4 }}>{card.value}</Text>
                </View>
                <TouchableOpacity>
                  <MaterialCommunityIcons name="dots-vertical" size={20} color={card.fg} />
                </TouchableOpacity>
              </Card.Content>
            </Card>
          ))}
        </ScrollView>

        {/* ANALYTICS CARDS */}
        <View style={{ paddingHorizontal: 16, marginTop: 8 }}>
          {/* LINE CHART: Asset Growth */}
          <Card  elevation={0} style={[styles.chartCard, {backgroundColor:colors.surface}]}>
            <Card.Content>
              <Text style={{ fontSize: 18, fontWeight: "700", color: colors.onBackground }}>Asset Growth</Text>
              <Text style={{ fontSize: 12, color: colors.onBackground, marginBottom: 8 }}>
                Track growth over the last 6 months
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator>
                <LineChart
                  data={{
                    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
                    datasets: [{ data: [10000, 15000, 20000, 22000, 28000, totalAssets] }],
                  }}
                  width={Math.max(SCREEN_WIDTH - 32, 400)}
                  height={180}
                  yAxisLabel="$"
                  chartConfig={{
                    backgroundGradientFrom: colors.surface,
                    backgroundGradientTo: colors.surface,
                    decimalPlaces: 0,
                    color: (opacity = 1) => `rgba(98,0,238,${opacity})`,
                    labelColor: () => colors.onBackground,
                  }}
                  style={{ borderRadius: 12 }}
                />
              </ScrollView>
            </Card.Content>
          </Card>

          {/* BAR CHART: Asset Distribution */}
          <Card  elevation={0} style={[styles.chartCard, {backgroundColor:colors.surface}]}>
            <Card.Content>
              <Text style={{ fontSize: 18, fontWeight: "700", color: colors.onBackground }}>Asset Distribution</Text>
              <Text style={{ fontSize: 12, color: colors.onBackground, marginBottom: 8 }}>
                Compare values of your assets
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator>
                <BarChart
                  data={{ labels: barLabels, datasets: [{ data: barValues }] }}
                  width={Math.max(SCREEN_WIDTH - 32, 400)}
                  height={180}
                  yAxisLabel="$"
                  chartConfig={{
                    backgroundGradientFrom: colors.surface,
                    backgroundGradientTo: colors.surface,
                    decimalPlaces: 0,
                    color: (opacity = 1) => `rgba(3,218,198,${opacity})`,
                    labelColor: () => colors.onBackground,
                  }}
                  style={{ borderRadius: 12 }}
                />
              </ScrollView>
            </Card.Content>
          </Card>

          {/* DONUT CHART: Portfolio Allocation */}
          <Card  elevation={0} style={[styles.chartCard, {backgroundColor:colors.surface}]}>
            <Card.Content>
              <Text style={{ fontSize: 18, fontWeight: "700", color: colors.onBackground }}>Portfolio Allocation</Text>
              <Text style={{ fontSize: 12, color: colors.onBackground, marginBottom: 8 }}>
                Allocation by asset types
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator>
                <PieChart
                  data={donutData}
                  width={Math.max(SCREEN_WIDTH - 32, 400)}
                  height={180}
                  chartConfig={{ color: (opacity = 1) => `rgba(0,0,0,${opacity})` }}
                  accessor="population"
                  backgroundColor="transparent"
                  paddingLeft="15"
                  center={[10, 0]}
                  absolute
                />
              </ScrollView>
            </Card.Content>
          </Card>
        </View>

        {/* RECENT ASSETS */}
        <Text style={[styles.sectionTitle, { color: colors.onBackground }]}>Recent Assets</Text>
        <FlatList
          data={recentAssets}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          renderItem={({ item }) => (
            <Card elevation={0} style={[styles.assetCard, { backgroundColor: colors.surface }]}>
              <Card.Title
                title={item.name}
                subtitle={`${item.type} • $${item.value}`}
                left={(props) => <Avatar.Icon {...props} icon="wallet" size={40} style={{ backgroundColor: colors.primary }} />}
                right={(props) => (
                  <TouchableOpacity style={{ marginRight: 8 }}>
                    <MaterialCommunityIcons {...props} name="dots-vertical" size={20} color={colors.onBackground} />
                  </TouchableOpacity>
                )}
                titleStyle={{ color: colors.onBackground, fontWeight: "600" }}
                subtitleStyle={{ color: colors.onSurfaceVariant }}
              />
            </Card>
          )}
          ItemSeparatorComponent={() => <Divider style={{ marginVertical: 6 }} />}
        />

        {/* ALL ASSETS */}
        <Text style={[styles.sectionTitle, { color: colors.onBackground }]}>All Assets</Text>
        <FlatList
          data={assets}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}
          renderItem={({ item }) => (
            <Card elevation={0} style={[styles.assetCard, { backgroundColor: colors.surface }]}>
              <Card.Title
                title={item.name}
                subtitle={`${item.type} • $${item.value}`}
                left={(props) => <Avatar.Icon {...props} icon="cash" size={40} style={{ backgroundColor: colors.secondaryContainer }} />}
                right={(props) => (
                  <TouchableOpacity style={{ marginRight: 8 }}>
                    <MaterialCommunityIcons {...props} name="dots-vertical" size={20} color={colors.onBackground} />
                  </TouchableOpacity>
                )}
                titleStyle={{ color: colors.onBackground, fontWeight: "600" }}
                subtitleStyle={{ color: colors.onSurfaceVariant }}
              />
            </Card>
          )}
          ItemSeparatorComponent={() => <Divider style={{ marginVertical: 6 }} />}
        />
      </ScrollView>
</LinearGradient>
      {/* FLOATING ADD BUTTON */}
      <FAB
        icon="plus"
        color={colors.onPrimary}
        style={{
          position: "absolute",
          bottom: 24,
          right: 24,
          backgroundColor: colors.primary,
        }}
        onPress={() => console.log("Add new asset")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  summaryCard: {
    width: 160,
    height: 100,
    marginRight: 12,
    borderRadius: 12,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  chartCard: {
    marginVertical: 8,
    borderRadius: 12,
    padding: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginHorizontal: 16,
    marginVertical: 16,
  },
  assetCard: {
    borderRadius: 12,
  },
});
