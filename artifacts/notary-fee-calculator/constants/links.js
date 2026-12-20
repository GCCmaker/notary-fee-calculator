import { Platform } from "react-native";

export const APOSTILLE_APP_STORE_URL = Platform.select({
  android: "https://play.google.com/store/apps/details?id=com.gallivantcore.apostillelookup",
  ios: null,
  default: null,
});
