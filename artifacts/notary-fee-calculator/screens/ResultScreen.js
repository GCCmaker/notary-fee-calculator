import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ACT_TYPES,
  NOTARY_FEES,
  NO_CAP_DISCLOSURE_STATES,
  POSTED_FEE_SCHEDULE_STATES,
} from "../data/notaryFees";
import { APOSTILLE_APP_STORE_URL } from "../constants/links";

export default function ResultScreen({ route, navigation }) {
  const { actKey } = route.params;
  const state = NOTARY_FEES.find(item => item.code === route.params.state?.code);
  if (!state || !ACT_TYPES.some(act => act.key === actKey)) {
    return <View style={styles.scroll}><Text style={styles.stateName}>Select an act type to continue.</Text></View>;
  }
  return <FeeContent key={`${state.code}-${actKey}`} state={state} actKey={actKey} navigation={navigation}
    mustDisclose={NO_CAP_DISCLOSURE_STATES.includes(state.code)}
    mustPost={POSTED_FEE_SCHEDULE_STATES.includes(state.code)} />;
}

function FeeContent({ state, actKey, navigation, mustDisclose = false, mustPost = false }) {
  const act = ACT_TYPES.find((a) => a.key === actKey);
  const feePerAct = state[actKey];
  const feeNote = state[`${actKey}Note`] || state.note;
  const ronNote = actKey === "ron" ? state.ronNote : null;

  const [signatures, setSignatures] = useState("1");
  const [travelFee, setTravelFee] = useState("0");

  const sigCount = Math.max(1, parseInt(signatures, 10) || 1);
  const travel = parseFloat(travelFee) || 0;

  const total = useMemo(() => {
    if (feePerAct == null) return null;
    return feePerAct * sigCount + travel;
  }, [feePerAct, sigCount, travel]);

  const noCap = !state.hasCap || feePerAct == null;

  return (
    <SafeAreaView edges={["left", "right", "bottom"]} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.stateName}>{state.name}</Text>
        <Text style={styles.actLabel}>{act.label}</Text>

        {noCap ? (
          <View style={styles.noCapBox}>
            <Text style={styles.noCapTitle}>
              {actKey === "ron" && state.ronNote
                ? state.ronNote
                : "No statutory maximum fee"}
            </Text>
            <Text style={styles.noCapText}>
              {state.name} does not set a legal cap on this fee. The notary sets their
              own rate based on what the market will bear — typically $5–$25 per act.
              {mustDisclose &&
                " State law requires the notary to disclose their fee to you before performing the service."}
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.feeBox}>
              <Text style={styles.feeLabel}>Legal maximum per signature</Text>
              <Text style={styles.feeAmount}>${feePerAct.toFixed(2)}</Text>
              {feeNote && <Text style={styles.feeNote}>{feeNote}</Text>}
              {ronNote && <Text style={styles.feeNote}>{ronNote}</Text>}
            </View>

            <View style={styles.calcBox}>
              <Text style={styles.calcTitle}>Calculate your total</Text>

              <View style={styles.inputRow}>
                <Text style={styles.inputLabel}>Number of signatures</Text>
                <TextInput
                  accessibilityLabel="Number of signatures"
                  style={styles.input}
                  keyboardType="number-pad"
                  value={signatures}
                  onChangeText={setSignatures}
                />
              </View>

              <View style={styles.inputRow}>
                <Text style={styles.inputLabel}>Travel fee (if mobile notary)</Text>
                <TextInput
                  accessibilityLabel="Travel fee"
                  style={styles.input}
                  keyboardType="decimal-pad"
                  value={travelFee}
                  onChangeText={setTravelFee}
                  placeholder="0"
                />
              </View>

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Estimated total</Text>
                <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
              </View>
              <Text style={styles.disclaimer}>
                Travel fees are generally not capped by the notarial-act statute and are
                set by the notary. This is an estimate, not a quote.
              </Text>
            </View>
          </>
        )}

        {mustPost && (
          <Text style={styles.footnote}>
            {state.name} requires notaries to post or display their fee schedule.
          </Text>
        )}

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.popTo("StatePicker")}
        >
          <Text style={styles.secondaryButtonText}>Check another state</Text>
        </TouchableOpacity>

        {APOSTILLE_APP_STORE_URL ? (
          <TouchableOpacity
            style={styles.crossLinkBox}
            accessibilityRole="link"
            onPress={() => Linking.openURL(APOSTILLE_APP_STORE_URL)}
          >
            <Text style={styles.crossLinkTitle}>Need an apostille too?</Text>
            <Text style={styles.crossLinkText}>
              If your document is headed overseas, check requirements by country in our
              companion app, Apostille Lookup — by the same developer.
            </Text>
            <Text style={styles.crossLinkCta}>Open Apostille Lookup →</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.crossLinkBox}>
            <Text style={styles.crossLinkTitle}>Need an apostille too?</Text>
            <Text style={styles.crossLinkText}>
              If your document is headed overseas, check requirements by country in our
              companion app, Apostille Lookup — by the same developer.
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.ctaBox}
          onPress={() => Linking.openURL("https://nomadsnotary.com")}
        >
          <Text style={styles.ctaTitle}>Need this notarized today?</Text>
          <Text style={styles.ctaText}>
            Nomads Notary Services offers mobile and remote online notarization across
            Florida — book an appointment in minutes.
          </Text>
          <Text style={styles.ctaLink}>Visit nomadsnotary.com →</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("About")}>
          <Text style={styles.aboutLinkText}>Sources & about this data</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAF5EB" },
  scroll: { padding: 20, paddingBottom: 40 },
  stateName: { fontSize: 22, fontWeight: "700", color: "#375C47" },
  actLabel: { fontSize: 15, color: "#52665A", marginTop: 2, marginBottom: 16 },
  feeBox: {
    backgroundColor: "#375C47",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    marginBottom: 16,
  },
  feeLabel: { color: "#E8D5B0", fontSize: 13, marginBottom: 6 },
  feeAmount: { color: "#FFFFFF", fontSize: 44, fontWeight: "800" },
  feeNote: { color: "#E8D5B0", fontSize: 12, marginTop: 8, textAlign: "center" },
  noCapBox: {
    backgroundColor: "#FAF5EB",
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E8D5B0",
    marginBottom: 16,
  },
  noCapTitle: { fontSize: 16, fontWeight: "700", color: "#8A5A00", marginBottom: 6 },
  noCapText: { fontSize: 14, color: "#6F5527", lineHeight: 20 },
  calcBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: "#D5E2DA",
    marginBottom: 16,
  },
  calcTitle: { fontSize: 16, fontWeight: "600", color: "#375C47", marginBottom: 12 },
  inputRow: { marginBottom: 12 },
  inputLabel: { fontSize: 13, color: "#52665A", marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#D5E2DA",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: "#375C47",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#D5E2DA",
  },
  totalLabel: { fontSize: 15, fontWeight: "600", color: "#375C47" },
  totalAmount: { fontSize: 22, fontWeight: "800", color: "#375C47" },
  disclaimer: { fontSize: 11, color: "#7B887F", marginTop: 8, lineHeight: 15 },
  footnote: { fontSize: 12, color: "#7B887F", marginBottom: 16, lineHeight: 17 },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#375C47",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  secondaryButtonText: { color: "#375C47", fontSize: 15, fontWeight: "600" },
  crossLinkBox: {
    backgroundColor: "#F3E7CF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
  },
  crossLinkTitle: { fontSize: 14, fontWeight: "700", color: "#375C47", marginBottom: 4 },
  crossLinkText: { fontSize: 13, color: "#52665A", lineHeight: 18 },
  crossLinkCta: { fontSize: 13, fontWeight: "700", color: "#375C47", marginTop: 10 },
  ctaBox: {
    backgroundColor: "#375C47",
    borderRadius: 14,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#C8923A",
  },
  ctaTitle: { fontSize: 15, fontWeight: "700", color: "#FFFFFF", marginBottom: 6 },
  ctaText: { fontSize: 13, color: "#E8D5B0", lineHeight: 18, marginBottom: 10 },
  ctaLink: { fontSize: 13, fontWeight: "700", color: "#DE971B" },
  aboutLinkText: {
    color: "#C8923A",
    fontSize: 13,
    textDecorationLine: "underline",
    textAlign: "center",
  },
});
