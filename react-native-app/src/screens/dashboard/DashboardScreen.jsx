import React from "react";
import {
  View,
  ScrollView,
  Pressable,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Card, Avatar, Text, useTheme, Appbar, Divider } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import { ProgressChart } from "react-native-chart-kit";
import { withOpacity } from "../../utils/colorUtils";
import { useRouter } from "expo-router";
import VaultIcon from "../../assets/icons/vaults-small-3.svg";
import AssetsIcon from "../../assets/icons/shops-garage-2.svg";
import StocksIcon from "../../assets/icons/laptops-1.svg";
import WarrantyIcon from "../../assets/icons/documents-2.svg";
import InsuranceIcon from "../../assets/icons/cash-machines-2.svg";
import LicenseIcon from "../../assets/icons/cards-rainbow-1.svg";
import ReciptsIcon from "../../assets/icons/shopping-price-tag-3.svg";
import SubscriptionsIcon from "../../assets/icons/piggy-banks-gold-3.svg";

const { width } = Dimensions.get("window");
const recentItems = [
  {
    title: "iPhone 15 Pro",
    category: "Physical Asset",
    date: "2 days ago",
  },
  {
    title: "Health Insurance Renewal",
    category: "Insurance",
    date: "5 days ago",
  },
  {
    title: "Netflix Subscription",
    category: "Subscription",
    date: "1 week ago",
  },
];

const upcomingReminders = [
  {
    title: "Car Insurance Expiry",
    due: "In 5 days",
  },
  {
    title: "Laptop Warranty Ends",
    due: "In 12 days",
  },
  {
    title: "Domain Renewal",
    due: "In 20 days",
  },
];

const categories = [
  {
    title: "Digital Assets",
    subtitle: "$32,400",
    change: "+4.8%",
    path:'digital',
    icon: <VaultIcon width={90} height={90}  />,
  },
  {
    title: "Physical Assets",
    subtitle: "$18,900",
    path:'physical',
    change: "+1.2%",
    icon: <AssetsIcon width={90} height={90}  />,
  },
  {
    title: "Stocks",
    subtitle: "$145,500",
    path:'Stock',
    change: "+16.4%",
    icon: <StocksIcon width={90} height={90}  />,
  },
  {
    title: "Insurances",
    subtitle: "$52,000",
    path:'insurance',
    change: "+3.1%",
    icon: <WarrantyIcon width={90} height={90}  />,
  },
  {
    title: "Warranties",
    subtitle: "$8,400",
    path:'warranty',
    change: "-0.6%",
    icon: <InsuranceIcon width={90} height={90}  />,
  },
  {
    title: "Licenses",
    subtitle: "$8,400",
    path:'license',
    change: "-0.6%",
    icon: <LicenseIcon width={100} height={100}  />,
  },
  {
    title: "Receipts",
    subtitle: "$8,400",
    path:'receipt',
    change: "-0.8%",
    icon: <ReciptsIcon width={90} height={90}  />,
  },
  {
    title: "Subscriptions",
    subtitle: "$8,400",
    path:'subscription',
    change: "+2.6%",
    icon: <SubscriptionsIcon width={90} height={90}  />,
  },
];

export default function DashboardScreen() {
  const { colors } = useTheme();
  const styles = useStyleSheet({ colors });
  const router = useRouter();

  const data = {
    labels: ["Swim", "Bike", "Run"],
    data: [0.4, 0.6, 0.8],
  };

  const chartConfig = {
    backgroundGradientFromOpacity: 0,
    backgroundGradientToOpacity: 0,
    color: (opacity = 1) => withOpacity(colors.onPrimary, opacity),
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: false,
  };

  return (
    <>
       <LinearGradient
            colors={[colors.surface, colors.background]}
          > 
        <ScrollView
          contentContainerStyle={[
            styles.scrollContainer,
           
          ]}
        >
            <View style={styles.greetingContainer}>
        <View style={styles.greetings}>
          <Text style={styles.greetingTitle}>Good Morning, Alex!</Text>
          <Text style={styles.greetingSubtitle}>Here's your dashboard</Text>
        </View>
      </View>

          <LinearGradient
            colors={[colors.primary, withOpacity(colors.primary,0.2)]}
            style={styles.totalCard}
          >
            <View style={styles.totalContent}>
              <Text style={styles.totalTitle}>Total Asset Value</Text>
              <Text style={styles.totalAmount}>$195,890.00</Text>
              <Text style={styles.assetGrowth}>+1.2% Last 30 Days</Text>
            </View>
            <View>
              <ProgressChart
                data={data}
                width={150} // leave some padding
                height={160}
                strokeWidth={8}
                radius={20}
                chartConfig={chartConfig}
                hideLegend={true}
              />
            </View>
          </LinearGradient>

          {/* Tabs */}
          <View style={styles.tabsRow}>
            <Text variant="titleMedium" style={{color:colors.onBackground}}>Manage</Text>
            <Divider flex={1} style={{backgroundColor:colors.border, height:1}}></Divider>
          </View>

          <View style={styles.grid}>
        {categories.map((item, index) => (
          <Pressable style={styles.card} key={index} onPress={()=>router.push(`/(main)/(tabs)/dashboard/${item.path}`)} android_ripple={false}>

  <Card  elevation={0} >
    <View style={styles.iconWrapper}>
      <View style={styles.iconGradient}>
      {item.icon}
      </View>
    </View>

    <Card.Content  style={styles.cardContent}>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
      <Text
        style={[
          styles.greenText,
          { color: item.change.startsWith("-") ? colors.error : colors.success }
        ]}
      >
        {item.change} Return
      </Text>
    </Card.Content>
  </Card>
          </Pressable>

))}
          </View>

          {/* Recent Items */}
<View style={styles.sectionHeader}>
  <Text style={styles.sectionTitle}>Recent Items</Text>
  <Divider style={{ flex: 1, height: 1, backgroundColor: colors.border, marginLeft: 10 }} />
</View>

<View style={styles.listContainer}>
  {recentItems.map((item, index) => (
    <View key={index} style={styles.listItem}>
      <View>
        <Text style={styles.listTitle}>{item.title}</Text>
        <Text style={styles.listSubtitle}>{item.category}</Text>
      </View>
      <Text style={styles.listTime}>{item.date}</Text>
    </View>
  ))}
</View>


{/* Upcoming Reminders */}
<View style={[styles.sectionHeader, { marginTop: 22 }]}>
  <Text style={styles.sectionTitle}>Upcoming Reminders</Text>
  <Divider style={{ flex: 1, height: 1, backgroundColor: colors.border, marginLeft: 10 }} />
</View>

<View style={styles.listContainer}>
  {upcomingReminders.map((item, index) => (
    <View key={index} style={styles.listItem}>
      <View>
        <Text style={styles.listTitle}>{item.title}</Text>
      </View>
      <Text style={[styles.listTime, { color: colors.primary }]}>{item.due}</Text>
    </View>
  ))}
</View>


        </ScrollView>
      </LinearGradient>
    </>
  );
}

const useStyleSheet = ({ colors }) =>
  StyleSheet.create({
    container: {

    },
    scrollContainer: {
      paddingHorizontal: 12,
      paddingBottom:60
    },
      greetingContainer: {
  backgroundColor: "transparent",
  paddingHorizontal: 4,
  justifyContent: "center",
},
greetings: {
  flex: 1,
  flexDirection: "column",
  justifyContent: "center",
  height:80
},
greetingTitle: {
  fontSize: 18,
  fontWeight: "700",
  color: colors.onBackground,
},
greetingSubtitle: {
  fontSize: 14,
  color: withOpacity(colors.onBackground, 0.6),
},
    totalCard: {
      borderRadius: 16,
      padding: 12,
      paddingRight: 0,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    totalContent: {
      flex: 1,
    },
    totalTitle: {
      fontSize: 16,
      fontWeight: "500",
      color: withOpacity(colors.onPrimary, 0.75),
    },
    totalAmount: {
      fontSize: 32,
      fontWeight: "800",
      marginTop: 5,
      color: colors.onPrimary,
    },
    assetGrowth: {
      fontSize: 12,
      marginTop: 10,
      color: withOpacity(colors.onPrimary, 0.75),
    },
    tabsRow: {
      flexDirection: "row",
      marginTop: 20,
      marginHorizontal:8,
      gap:16,
      alignItems:'center',
      justifyContent:"center"
    },
    tabButton: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 20,
      marginRight: 10,
    },
    tabActive: {
      backgroundColor: colors.primary,
    },
    tabInactive: {
      backgroundColor: colors.surface,
    },
    tabTextActive: {
      fontSize: 14,
      fontWeight: "500",
      color: colors.onPrimary,
    },
    tabTextInactive: {
      fontSize: 14,
      fontWeight: "500",
      color: colors.onSurface,
    },
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      marginTop: 20,
       gap: '1%',
    },
   card: {
  width: '49%',
  backgroundColor: colors.surface,
  borderRadius: 20,
  padding: 8,
  paddingHorizontal:8,
  paddingBottom:0,
  flexDirection:'column',
  alignItems:'center',
  justifyContent:'center',
  borderWidth:1,
  borderColor:colors.outline,
},

iconWrapper: {
  zIndex: 1,
},

iconGradient: {
  width: 60,
  height: 60,
   alignItems:'center',
  justifyContent:'center',
  marginHorizontal:'auto',
  marginTop: 6,
  borderRadius:16
},

cardContent: {
  marginTop: 6,
  alignItems: 'center',
},

cardTitle: {
  fontSize: 16,
  fontWeight: '700',
  color: colors.onBackground,
  textAlign: 'center',
},

cardSubtitle: {
  fontSize: 14,
  color: colors.onSurface,
  marginTop: 4,
  textAlign: 'center',
},

greenText: {
  fontSize: 12,
  marginTop: 6,
  color: colors.success,
  fontWeight:700,
  textAlign: 'center',
},
    orangeText: {
      fontSize: 12,
      marginTop: 6,
      marginLeft: 50,
      fontWeight:700,
      color: colors.warning,
    },


    sectionHeader: {
  flexDirection: "row",
  alignItems: "center",
  marginTop: 24,
  marginBottom: 6,
  paddingHorizontal: 8,
},

sectionTitle: {
  fontSize: 18,
  fontWeight: "700",
  marginBottom:8,
  color: colors.onBackground,
},

listContainer: {
  backgroundColor: colors.surface,
  borderRadius: 16,
  padding: 10,
  marginHorizontal: 4,
  borderWidth: 1,
  borderColor: colors.outline,
},

listItem: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  paddingVertical: 10,
  borderBottomWidth: 1,
  borderColor: withOpacity(colors.outline, 0.4),
},

listTitle: {
  fontSize: 15,
  fontWeight: "600",
  color: colors.onBackground,
},

listSubtitle: {
  fontSize: 12,
  color: withOpacity(colors.onSurface, 0.6),
},

listTime: {
  fontSize: 12,
  color: withOpacity(colors.onSurface, 0.7),
},

  });
