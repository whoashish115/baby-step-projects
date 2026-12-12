import React, { useState } from "react";
import { View, ScrollView, StyleSheet, Pressable, Platform, KeyboardAvoidingView } from "react-native";
import { TextInput, Button, Text, useTheme, IconButton } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import DatePicker from "react-native-date-picker";
import RouteBox from "../../../components/RouteBox";
import { withOpacity } from "../../../utils/colorUtils";

export default function AddInsuranceScreen() {
  const { colors } = useTheme();
  const styles = useStyleSheet(colors);

  const [policyType, setPolicyType] = useState(null);
  const [form, setForm] = useState({
    name: "",
    provider: "",
    number: "",
    startDate: new Date(),
    endDate: new Date(),
    coverage: "",
    premium: "",
    deductible: "",
  });

  const [openStart, setOpenStart] = useState(false);
  const [openEnd, setOpenEnd] = useState(false);

  const types = [
    { title: "Travel Insurance", icon: "airplane", desc: "Peace of mind while traveling" },
    { title: "Pet Insurance", icon: "paw", desc: "Cover your furry friends' health" },
    { title: "Health Insurance", icon: "hospital-box", desc: "Protect your health and medical bills" },
    { title: "Life Insurance", icon: "heart", desc: "Financial security for your loved ones" },
    { title: "Auto Insurance", icon: "car", desc: "Coverage for your vehicle damages" },
    { title: "Home Insurance", icon: "home", desc: "Protect your home and assets" },
    { title: "Gadget Insurance", icon: "cellphone", desc: "Protect your devices" },
  ];

  const formatDate = (date) => date.toLocaleDateString();

  return (
    <View flex={1}>
      <View style={[styles.header, { backgroundColor: colors.surface }]}>
        <Text style={[styles.headerTitle, { color: colors.onBackground }]}>
          Add Insurance
        </Text>
        <View style={styles.actions}>
          <IconButton icon="filter-variant" size={24} iconColor={colors.onBackground} />
          <IconButton icon="table" size={24} iconColor={colors.onBackground} />
        </View>
      </View>

      <RouteBox />
   <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"} // iOS uses padding, Android usually height
    keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20} // adjust as needed for header
  >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.sectionTitle}>Insurance Information</Text>
        <TextInput
          label="Policy Name *"
          mode="outlined"
          value={form.name}
          onChangeText={(text) => setForm({ ...form, name: text })}
          style={styles.input}
        />

        <View style={styles.row}>
          <TextInput
            label="Provider *"
            mode="outlined"
            value={form.provider}
            onChangeText={(text) => setForm({ ...form, provider: text })}
            style={[styles.input, { flex: 1, marginRight: 8 }]}
          />
          <TextInput
            label="Policy Number *"
            mode="outlined"
            value={form.number}
            onChangeText={(text) => setForm({ ...form, number: text })}
            style={[styles.input, { flex: 1 }]}
          />
        </View>

        <Text style={[styles.subSectionTitle,{paddingHorizontal:8,  paddingVertical:12}]}>Policy Type *</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {types.map((type, index) => (
            <Pressable key={index} onPress={() => setPolicyType(type.title)}>
              <View
                style={[
                  styles.chip,
                  policyType === type.title && { backgroundColor: colors.primary },
                ]}
              >
                <MaterialCommunityIcons
                  name={type.icon}
                  size={24}
                  color={policyType === type.title ? colors.onPrimary : colors.primary}
                  style={{ marginBottom: 4 }}
                />
                <Text
                  style={[
                    styles.chipText,
                    policyType === type.title && { color: colors.onPrimary, fontWeight: "700" },
                  ]}
                >
                  {type.title}
                </Text>
                <Text style={styles.chipDesc}>{type.desc}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Coverage Details</Text>

        <View style={styles.row}>
          <Pressable style={{ flex: 1, marginRight: 8 }} onPress={() => setOpenStart(true)}>
            <TextInput
              label="Start Date"
              mode="outlined"
              value={formatDate(form.startDate)}
              editable={false}
              pointerEvents="none"
              style={styles.input}
            />
          </Pressable>
          <Pressable style={{ flex: 1 }} onPress={() => setOpenEnd(true)}>
            <TextInput
              label="End Date"
              mode="outlined"
              value={formatDate(form.endDate)}
              editable={false}
              pointerEvents="none"
              style={styles.input}
            />
          </Pressable>
        </View>

        <DatePicker
          modal
          mode="date"
          open={openStart}
          date={form.startDate}
          onConfirm={(date) => {
            setOpenStart(false);
            setForm({ ...form, startDate: date });
          }}
          onCancel={() => setOpenStart(false)}
        />

        <DatePicker
          modal
          mode="date"
          open={openEnd}
          date={form.endDate}
          onConfirm={(date) => {
            setOpenEnd(false);
            setForm({ ...form, endDate: date });
          }}
          onCancel={() => setOpenEnd(false)}
        />

        <View style={styles.row}>
          <TextInput
            label="Coverage Amount"
            mode="outlined"
            placeholder="$100,000"
            value={form.coverage}
            onChangeText={(text) => setForm({ ...form, coverage: text })}
            style={[styles.input, { flex: 1, marginRight: 8 }]}
          />
          <TextInput
            label="Premium"
            mode="outlined"
            placeholder="$500/month"
            value={form.premium}
            onChangeText={(text) => setForm({ ...form, premium: text })}
            style={[styles.input, { flex: 1 }]}
          />
        </View>

        <TextInput
          label="Deductible"
          mode="outlined"
          placeholder="$500"
          value={form.deductible}
          onChangeText={(text) => setForm({ ...form, deductible: text })}
          style={styles.input}
        />

        <Button
          mode="contained"
          onPress={() => console.log(form, policyType)}
          style={styles.saveButton}
        >
          Save Policy
        </Button>
      </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const useStyleSheet = (colors) =>
  StyleSheet.create({
    container: {
      padding: 16,
      backgroundColor: colors.background,
      paddingBottom: 32,
    },
    row: {
      flexDirection: "row",
      marginBottom:4
    },
    input: {
      borderRadius: 30,  marginBottom:4,
      backgroundColor: colors.surface,
      color: colors.onBackground,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "700",
      marginBottom: 12,
      color: colors.onBackground,
    },
    subSectionTitle: {
      fontSize: 14,
      fontWeight: "600",
      color: colors.onBackground,
    },
    chipRow: {
      padding: 12,
      flexDirection: "row",
      alignItems: "center",
      borderRadius:20,
      backgroundColor:withOpacity(colors.surface,0.5)
    },
    chip: {
      width: 140,
      paddingVertical: 12,
      paddingHorizontal: 12,
      borderRadius: 16,
      backgroundColor: colors.surface,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 12,
    },
    chipText: {
      fontWeight: "600",
      color: colors.onSurface,
      textAlign: "center",
      fontSize: 12,
    },
    chipDesc: {
      fontSize: 10,
      color: colors.onSurface,
      textAlign: "center",
      marginTop: 2,
    },
    saveButton: {
      marginTop: 12,
      borderRadius: 30,
      paddingVertical: 6,
    },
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
  });
