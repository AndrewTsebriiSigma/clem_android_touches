import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer, DarkTheme, DefaultTheme, Theme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useTheme } from "../theme/ThemeProvider";
import type { RootStackParamList } from "./types";
import { useApp } from "../context/AppProvider";
import { AppTabs } from "./AppTabs";
import { SplashScreen } from "../screens/SplashScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { ready, profile } = useApp();
  const { c, isDark } = useTheme();
  const [needsOnboarding, setNeedsOnboarding] = useState<boolean | null>(null);

  useEffect(() => {
    if (!ready) return;
    // Onboarded once a dominant foot + name are set during the splash flow.
    setNeedsOnboarding(!(profile.activeFooter && profile.fullName));
  }, [ready, profile.activeFooter, profile.fullName]);

  const navTheme: Theme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme : DefaultTheme).colors,
      background: c.bg,
      card: c.bg,
      primary: c.orange,
      border: c.border,
      text: c.white,
    },
  };

  if (!ready || needsOnboarding === null) {
    return (
      <View style={{ flex: 1, backgroundColor: c.bg, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color={c.orange} />
      </View>
    );
  }

  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg } }}>
        {needsOnboarding ? <Stack.Screen name="Splash" component={SplashScreen} /> : null}
        <Stack.Screen name="Tabs" component={AppTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
