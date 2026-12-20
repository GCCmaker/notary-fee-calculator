import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import CoverScreen from "./screens/CoverScreen";

import StatePickerScreen from "./screens/StatePickerScreen";
import ActTypeScreen from "./screens/ActTypeScreen";
import ResultScreen from "./screens/ResultScreen";
import AboutScreen from "./screens/AboutScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Cover"
          screenOptions={{
            headerStyle: { backgroundColor: "#375C47" },
            headerTintColor: "#FFFFFF",
            headerTitleStyle: { fontWeight: "600" },
          }}
        >
          <Stack.Screen name="Cover" component={CoverScreen} options={{ headerShown: false }} />
          <Stack.Screen
            name="StatePicker"
            component={StatePickerScreen}
            options={{ title: "Notary Fee Calculator" }}
          />
          <Stack.Screen
            name="ActType"
            component={ActTypeScreen}
            options={{ title: "Select Act Type" }}
          />
          <Stack.Screen
            name="Result"
            component={ResultScreen}
            options={{ title: "Fee Result" }}
          />
          <Stack.Screen
            name="About"
            component={AboutScreen}
            options={{ title: "Sources & About" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
