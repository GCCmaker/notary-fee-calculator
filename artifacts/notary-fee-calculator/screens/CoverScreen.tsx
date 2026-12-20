import React, { useRef } from "react";
import { Alert, Animated, Image, Linking, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "../hooks/useColors";

const PRIVACY_URL = "https://gallivantcore.org/app-privacy";

export default function CoverScreen({ navigation }: { navigation: any }) {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const topPad = (isWeb ? 67 : insets.top) + 16;
  const bottomPad = (isWeb ? 34 : insets.bottom) + 16;

  const scale = useRef(new Animated.Value(1)).current;
  const to = (v: number) =>
    Animated.spring(scale, { toValue: v, useNativeDriver: !isWeb, speed: 40, bounciness: 4 }).start();

  const openPrivacy = async () => {
    try {
      await Linking.openURL(PRIVACY_URL);
    } catch {
      Alert.alert("Unable to open link", `Please visit ${PRIVACY_URL} in your browser.`);
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: c.background }]}>
      <View style={[styles.hero, { backgroundColor: c.deep, paddingTop: topPad }]}>
        <Image
          source={require("../assets/icon.png")}
          style={styles.logo}
          accessibilityLabel="Nomads Notary compass logo"
          testID="cover-logo"
        />
        <Text style={[styles.kicker, { color: c.gold }]}>NOMADS NOTARY</Text>
        <Text style={[styles.title, { color: c.deepForeground }]} accessibilityRole="header">
          Notary Fee Calculator
        </Text>
        <View style={[styles.rule, { backgroundColor: c.gold }]} />
        <Text style={[styles.lede, { color: c.deepForeground }]}>
          Look up state notary fees and total your acts, fully offline.
        </Text>
      </View>

      <View style={[styles.body, { paddingBottom: bottomPad }]}>
        <View style={styles.actions}>
          <Animated.View style={{ transform: [{ scale }] }}>
            <Pressable
              testID="get-started-button"
              accessibilityRole="button"
              accessibilityLabel="Get Started"
              onPress={() => navigation.navigate("StatePicker")}
              onPressIn={() => to(0.97)}
              onPressOut={() => to(1)}
              style={({ pressed }) => [
                styles.btn,
                { backgroundColor: c.primary, borderRadius: c.radius, opacity: pressed ? 0.9 : 1 },
              ]}
            >
              <Text style={[styles.btnLabel, { color: c.primaryForeground }]}>Get Started</Text>
            </Pressable>
          </Animated.View>

          <View style={styles.links}>
            <Pressable
              testID="about-link"
              accessibilityRole="link"
              accessibilityLabel="About and Sources"
              hitSlop={8}
              onPress={() => navigation.navigate("About")}
              style={({ pressed }) => [styles.link, pressed && { opacity: 0.55 }]}
            >
              <Text style={[styles.linkLabel, { color: c.primary }]}>About & Sources</Text>
            </Pressable>
            <Text style={[styles.dot, { color: c.mutedForeground }]}>{"\u00B7"}</Text>
            <Pressable
              testID="privacy-link"
              accessibilityRole="link"
              accessibilityLabel="Privacy Policy"
              accessibilityHint="Opens in your browser"
              hitSlop={8}
              onPress={openPrivacy}
              style={({ pressed }) => [styles.link, pressed && { opacity: 0.55 }]}
            >
              <Text style={[styles.linkLabel, { color: c.primary }]}>Privacy Policy</Text>
            </Pressable>
          </View>
        </View>

        <Text testID="cover-footer" style={[styles.footer, { color: c.mutedForeground }]}>
          Gallivant Core Consulting
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: {
    flexShrink: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingBottom: 32,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  logo: { width: 104, height: 104, borderRadius: 24, marginBottom: 18 },
  kicker: { fontSize: 12, letterSpacing: 3, fontWeight: "700" },
  title: {
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 6,
    fontFamily: Platform.select({ ios: "Georgia", android: "serif", default: "Georgia, serif" }),
  },
  rule: { width: 40, height: 2, marginVertical: 14 },
  lede: { fontSize: 15, lineHeight: 22, textAlign: "center", opacity: 0.88, maxWidth: 320 },
  body: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 28,
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
  },
  actions: { gap: 14 },
  btn: { minHeight: 54, paddingHorizontal: 18, alignItems: "center", justifyContent: "center" },
  btnLabel: { fontSize: 17, fontWeight: "700", letterSpacing: 0.3 },
  links: { flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10 },
  link: { minHeight: 44, justifyContent: "center", paddingHorizontal: 4 },
  linkLabel: { fontSize: 14, fontWeight: "600", textDecorationLine: "underline" },
  dot: { fontSize: 14 },
  footer: { fontSize: 12, letterSpacing: 1, textAlign: "center" },
});
