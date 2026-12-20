import React from "react";
import { Alert, View, Text, StyleSheet, ScrollView, Linking, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SOURCE_INFO } from "../data/notaryFees";

async function openExternalLink(url) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert("Unable to open link", `Please open this address manually:\n${url}`);
  }
}

export default function AboutScreen() {
  return (
    <SafeAreaView edges={["left", "right", "bottom"]} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>About this data</Text>
        <Text style={styles.paragraph}>
          Fee figures in this app are sourced from the {SOURCE_INFO.name}'s official
          state-by-state notary fee table, last checked against the source on{" "}
          {SOURCE_INFO.lastVerified}.
        </Text>
        <Text style={styles.paragraph}>
          State statutes change. Some states also apply special tiered fees for real
          estate transactions (for example, New Jersey) or per-signature rules that
          differ from the standard per-act fee (for example, Nevada and Texas) — read
          the notes on the result screen carefully for those states.
        </Text>
        <Text style={styles.paragraph}>
          This app provides general information only and is not legal advice. Always
          confirm the current fee with your notary or your state's notary regulating
          authority before an appointment.
        </Text>

        <TouchableOpacity accessibilityRole="link" onPress={() => openExternalLink(SOURCE_INFO.url)}>
          <Text style={styles.link}>View source: nationalnotary.org</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <Text style={styles.title}>Found an error?</Text>
        <Text style={styles.paragraph}>
          Notary fee statutes are updated by state legislatures periodically. If you
          believe a figure in this app is out of date, contact us with the state and
          the source of the correction.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.title}>Privacy & support</Text>
        <Text style={styles.paragraph}>Published by Gallivant Core Consulting, LLC.</Text>
        <TouchableOpacity
          testID="privacy-policy-link"
          accessibilityRole="link"
          accessibilityLabel="Privacy policy: gallivantcore.org/app-privacy"
          onPress={() => openExternalLink("https://gallivantcore.org/app-privacy")}
        >
          <Text style={styles.link}>Privacy policy</Text>
        </TouchableOpacity>
        <TouchableOpacity
          testID="support-email-link"
          accessibilityRole="link"
          onPress={() => openExternalLink("mailto:info@gallivantcore.org")}
        >
          <Text style={styles.link}>Support/contact: info@gallivantcore.org</Text>
        </TouchableOpacity>
        <TouchableOpacity
          testID="publisher-website-link"
          accessibilityRole="link"
          onPress={() => openExternalLink("https://gallivantcore.org")}
        >
          <Text style={styles.link}>Developer website: gallivantcore.org</Text>
        </TouchableOpacity>
        <Text style={styles.paragraph}>
          These links open an external website or your email app.
        </Text>

        <View style={styles.divider} />

        <TouchableOpacity accessibilityRole="link" onPress={() => openExternalLink("https://nomadsnotary.com")}>
          <Text style={styles.footerLink}>
            Need a notary in person or online? nomadsnotary.com →
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAF5EB" },
  scroll: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 20, fontWeight: "700", color: "#375C47", marginBottom: 10, marginTop: 10 },
  paragraph: { fontSize: 14, color: "#52665A", lineHeight: 21, marginBottom: 14 },
  link: { color: "#C8923A", fontSize: 14, textDecorationLine: "underline", marginBottom: 10 },
  divider: { height: 1, backgroundColor: "#D5E2DA", marginVertical: 16 },
  footerLink: { color: "#C8923A", fontSize: 13, fontWeight: "600" },
});
