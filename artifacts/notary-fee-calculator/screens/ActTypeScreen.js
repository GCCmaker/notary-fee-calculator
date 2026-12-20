import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ACT_TYPES } from "../data/notaryFees";

export default function ActTypeScreen({ route, navigation }) {
  const { state } = route.params;

  return (
    <SafeAreaView edges={["left", "right", "bottom"]} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.stateName}>{state.name}</Text>
        <Text style={styles.subtitle}>What kind of notarization do you need?</Text>
      </View>

      <View style={styles.cards}>
        {ACT_TYPES.map((act) => (
          <TouchableOpacity
            key={act.key}
            style={styles.card}
            accessibilityRole="button"
            onPress={() => navigation.navigate("Result", { state, actKey: act.key })}
          >
            <Text style={styles.cardTitle}>{act.label}</Text>
            <Text style={styles.cardDesc}>{act.description}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAF5EB" },
  header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12 },
  stateName: { fontSize: 24, fontWeight: "700", color: "#375C47" },
  subtitle: { fontSize: 14, color: "#52665A", marginTop: 4 },
  cards: { paddingHorizontal: 20, gap: 12 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: "#D5E2DA",
  },
  cardTitle: { fontSize: 17, fontWeight: "600", color: "#375C47", marginBottom: 6 },
  cardDesc: { fontSize: 13, color: "#52665A", lineHeight: 18 },
});
