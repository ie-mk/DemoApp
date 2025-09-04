import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./src/navigation/AppNavigator";
import { RootStackParamList } from "./src/types/navigation";
import * as Linking from "expo-linking";

export default function App() {
  const [initialRoute, setInitialRoute] =
    useState<keyof RootStackParamList | null>(null);

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const val = await AsyncStorage.getItem("isLoggedIn");
        setInitialRoute(val === "true" ? "Home" : "Welcome");
      } catch {
        setInitialRoute("Welcome");
      }
    };

    checkLogin();
  }, []);

  if (!initialRoute) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const linking = {
    prefixes: [Linking.createURL("/")],
    config: {
      screens: {
        Welcome: "welcome",
        Home: "home",
        Profile: "profile",
        // add other screens here
      },
    },
  };

  return (
    <NavigationContainer linking={linking} fallback={<ActivityIndicator />}>
      <AppNavigator initialRouteName={initialRoute} />
    </NavigationContainer>
  );
}
