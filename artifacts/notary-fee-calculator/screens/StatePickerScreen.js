import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NOTARY_FEES } from "../data/notaryFees";

export default function StatePickerScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const states = NOTARY_FEES;

  const filtered = useMemo(() => {
    if (!query.trim()) return states;
    const q = query.trim().toLowerCase();
    return states.filter(
      (s) => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q)
    );
  }, [query, states]);

  return (
    <SafeAreaView edges={["left", "right", "bottom"]} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Notary Fee Calculator</Text>
        <Text style={styles.subtitle}>Select your state to see the legal maximum</Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search state..."
        placeholderTextColor="#8A99A8"
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
      />

      <FlatList
        ListEmptyComponent={<Text style={styles.subtitle}>No states match your search.</Text>}
        data={filtered}
        keyExtractor={(item) => item.code}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            accessibilityRole="button"
            accessibilityLabel={item.name}
            onPress={() => navigation.navigate("ActType", { state: item })}
          >
            <Text style={styles.rowText}>{item.name}</Text>
            <Text style={styles.rowCode}>{item.code}</Text>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      <TouchableOpacity
        style={styles.aboutLink}
        onPress={() => navigation.navigate("About")}
      >
        <Text style={styles.aboutLinkText}>Sources & about this data</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAF5EB" },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  title: { fontSize: 26, fontWeight: "700", color: "#375C47" },
  subtitle: { fontSize: 14, color: "#52665A", marginTop: 4 },
  search: {
    marginHorizontal: 20,
    marginTop: 8,
    marginBottom: 4,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#D5E2DA",
    color: "#375C47",
  },
  list: { paddingHorizontal: 20, paddingBottom: 8 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
  },
  rowText: { fontSize: 17, color: "#375C47", fontWeight: "500" },
  rowCode: { fontSize: 14, color: "#7B887F", fontWeight: "600" },
  separator: { height: 1, backgroundColor: "#D5E2DA" },
  aboutLink: { padding: 16, alignItems: "center" },
  aboutLinkText: { color: "#C8923A", fontSize: 13, textDecorationLine: "underline" },
});
