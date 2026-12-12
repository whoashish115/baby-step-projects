import React, { useState } from "react";
import { View, ScrollView, StyleSheet, Image, FlatList, Dimensions, KeyboardAvoidingView, Platform } from "react-native";
import { TextInput, Button, Text, useTheme, IconButton, Portal, Divider } from "react-native-paper";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import RouteBox from "../../../components/RouteBox";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function AddReceiptScreen() {
  const { colors } = useTheme();
  const styles = useStyleSheet(colors);

  const [receipt, setReceipt] = useState({
    title: "",
    date: "",
    amount: "",
    category: "",
    paymentMethod: "",
    description: "",
    media: [],
  });

  const categories = ["Food", "Travel", "Health", "Shopping", "Bills", "Other"];
  const paymentMethods = ["Cash", "Credit Card", "Debit Card", "UPI", "Other"];

  // Media pickers
  const pickImageFromGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setReceipt((prev) => ({
        ...prev,
        media: [...prev.media, { type: "image", uri: result.assets[0].uri }],
      }));
    }
  };

  const pickImageFromCamera = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setReceipt((prev) => ({
        ...prev,
        media: [...prev.media, { type: "image", uri: result.assets[0].uri }],
      }));
    }
  };

  const pickDocument = async () => {
    const result = await DocumentPicker.getDocumentAsync({});
    if (result.type === "success") {
      setReceipt((prev) => ({
        ...prev,
        media: [...prev.media, { type: "file", uri: result.uri, name: result.name }],
      }));
    }
  };

  const removeMedia = (index) => {
    setReceipt((prev) => ({
      ...prev,
      media: prev.media.filter((_, i) => i !== index),
    }));
  };

  return (
       <View flex={1}>
          <View style={[styles.header, { backgroundColor: colors.surface }]}>
          <Text style={[styles.headerTitle, { color: colors.onBackground }]}>
            Add Receipt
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
      <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"} // iOS uses padding, Android usually height
    keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20} // adjust as needed for header
  >
    <ScrollView flex={1} contentContainerStyle={styles.container}>

      <Text style={styles.sectionTitle}>Receipt Information</Text>

      <TextInput
        label="Title"
        mode="outlined"
        value={receipt.title}
        onChangeText={(text) => setReceipt({ ...receipt, title: text })}
        style={styles.input}
      />

      <TextInput
        label="Date"
        mode="outlined"
        placeholder="MM/DD/YYYY"
        value={receipt.date}
        onChangeText={(text) => setReceipt({ ...receipt, date: text })}
        style={styles.input}
      />

      <TextInput
        label="Amount"
        mode="outlined"
        placeholder="$0.00"
        keyboardType="numeric"
        value={receipt.amount}
        onChangeText={(text) => setReceipt({ ...receipt, amount: text })}
        style={styles.input}
      />

      {/* Native Picker for Category */}
   <View style={[styles.pickerContainer, { paddingHorizontal: 12 }]}>
  <Picker
    selectedValue={receipt.category}
    onValueChange={(itemValue) => setReceipt({ ...receipt, category: itemValue })}
    style={{ color: colors.onBackground }}
    dropdownIconColor={colors.onBackground}
  >
    <Picker.Item label="Select Category" value="" />
    {categories.map((cat, idx) => (
      <Picker.Item key={idx} label={cat} value={cat} />
    ))}
  </Picker>
</View>

      {/* Native Picker for Payment Method */}
   <View style={[styles.pickerContainer, { paddingHorizontal: 12 }]}>
        <Picker
          selectedValue={receipt.paymentMethod}
          onValueChange={(itemValue) => setReceipt({ ...receipt, paymentMethod: itemValue })}
          style={{ color: colors.onBackground }}
          dropdownIconColor={colors.onBackground}
        >
          <Picker.Item label="Select Payment Method" value="" />
          {paymentMethods.map((method, idx) => (
            <Picker.Item key={idx} label={method} value={method} />
          ))}
        </Picker>
      </View>

      <TextInput
        label="Description / Notes"
        mode="outlined"
        multiline
        numberOfLines={3}
        value={receipt.description}
        onChangeText={(text) => setReceipt({ ...receipt, description: text })}
        style={styles.input}
      />
<View style={styles.mediaRow}>
  <Button
    mode="outlined"
    onPress={pickDocument}
    style={styles.addFilesButton}
    textColor={colors.onPrimary}
  >
    Add Files
  </Button>
</View>


      {/* Media List */}
      <FlatList
        data={receipt.media}
        keyExtractor={(_, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: 12 }}
        renderItem={({ item, index }) => (
          <View style={styles.mediaItem}>
            {item.type === "image" ? (
              <Image source={{ uri: item.uri }} style={styles.mediaImage} />
            ) : (
              <View style={styles.filePlaceholder}>
                <MaterialCommunityIcons name="file-document-outline" size={40} color={colors.primary} />
                <Text numberOfLines={1} style={{ fontSize: 12, width: 60 }}>
                  {item.name}
                </Text>
              </View>
            )}
            <IconButton
              icon="close-circle"
              size={20}
              style={styles.removeMediaButton}
              iconColor="red"
              onPress={() => removeMedia(index)}
            />
          </View>
        )}
      />

      <Button mode="contained" style={styles.saveButton} onPress={() => console.log("Save Receipt", receipt)}>
        Save Receipt
      </Button>
    </ScrollView>
  </KeyboardAvoidingView>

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
      padding: 16,
      backgroundColor: colors.background,
      paddingBottom: 32,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: "700",
      marginBottom: 12,
      color: colors.onBackground,
    },
    input: {
      marginBottom: 12,
      borderRadius: 12,
      backgroundColor: colors.surface,
      color: colors.onBackground,
    },
    pickerContainer: {
      marginBottom: 12,
      borderRadius: 30,
      backgroundColor: colors.surface,
    },
    pickerLabel: {
      marginLeft: 12,
      marginTop: 8,
      color: colors.onBackground,
    },
   mediaRow: {
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 12,
},
addFilesButton: {
  flex: 1,         
  paddingVertical: 4,
  marginVertical:8,
  backgroundColor:colors.primary,
  justifyContent: "center",
},
    mediaItem: {
      marginRight: 12,
      position: "relative",
      width: 80,
      height: 80,
      borderRadius: 12,
      overflow: "hidden",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#eee",
    },
    mediaImage: {
      width: "100%",
      height: "100%",
    },
    filePlaceholder: {
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      height: "100%",
    },
    removeMediaButton: {
      position: "absolute",
      top: -8,
      right: -8,
    },
    saveButton: {
      marginTop: 24,
      borderRadius: 30,
      paddingVertical: 6,
    },
  });
