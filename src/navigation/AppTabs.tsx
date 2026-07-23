import React from "react";
import { View, ScrollView, Pressable, StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeProvider";
import { AppText } from "../components/ui/AppText";
import type { TabParamList, AppStackParamList } from "./types";
import { HomeScreen } from "../screens/HomeScreen";
import { TouchCounterScreen } from "../screens/TouchCounterScreen";
import { StatsScreen } from "../screens/StatsScreen";
import { AICoachScreen } from "../screens/AICoachScreen";
import { SettingsScreen } from "../screens/SettingsScreen";
import { RegisterScreen } from "../screens/RegisterScreen";
import { PassportScreen } from "../screens/PassportScreen";
import { Challenge30Screen } from "../screens/Challenge30Screen";
import { MatchDayPrepScreen } from "../screens/MatchDayPrepScreen";
import { ReflectionScreen } from "../screens/ReflectionScreen";
import { EvaluationScreen } from "../screens/EvaluationScreen";
import { LineupScreen } from "../screens/LineupScreen";
import { RosterScreen } from "../screens/RosterScreen";
import { NoteToCoachScreen } from "../screens/NoteToCoachScreen";
import { PrivacyPolicyScreen } from "../screens/PrivacyPolicyScreen";
import { TermsScreen } from "../screens/TermsScreen";

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<AppStackParamList>();

// Every destination shown in the scrollable bottom bar. The 5 entries with
// `tab` switch tabs; the rest are sub-pages navigated inside the active stack.
type NavItem = {
  route: string;
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  tab?: keyof TabParamList;
};

const NAV_ITEMS: NavItem[] = [
  { route: "Home", label: "Home", icon: "home-variant", tab: "Home" },
  { route: "Counter", label: "Counter", icon: "gesture-tap", tab: "Counter" },
  { route: "Stats", label: "Stats", icon: "chart-bar", tab: "Stats" },
  { route: "Coach", label: "Agent", icon: "robot", tab: "Coach" },
  { route: "Register", label: "Register", icon: "account-edit" },
  { route: "Passport", label: "Passport", icon: "card-account-details-outline" },
  { route: "Reflection", label: "Reflect", icon: "brain" },
  { route: "Evaluation", label: "Evaluate", icon: "star" },
  { route: "Lineup", label: "Lineup", icon: "view-grid" },
  { route: "Roster", label: "Roster", icon: "account-group" },
  { route: "NoteToCoach", label: "Note", icon: "message-text" },
  { route: "Challenge", label: "Challenge", icon: "calendar-check" },
  { route: "MatchPrep", label: "Prep", icon: "checkbox-marked-outline" },
  { route: "Settings", label: "Settings", icon: "cog", tab: "Settings" },
];

function ScrollableTabBar({ state, navigation }: BottomTabBarProps) {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();

  // Determine the currently focused route (including nested sub-pages).
  const activeTab = state.routes[state.index];
  const nested = getFocusedRouteNameFromRoute(activeTab) ?? (activeTab.name as string);
  const activeName = nested;

  return (
    <View style={[styles.barWrap, { backgroundColor: c.navBg, borderTopColor: c.border, paddingBottom: Math.max(insets.bottom, 8) }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.barContent}>
        {NAV_ITEMS.map((item) => {
          const active = activeName === item.route || (item.tab && activeTab.name === item.tab && nested === item.tab);
          const color = active ? c.orange : c.muted;
          return (
            <Pressable
              key={item.route}
              style={styles.item}
              onPress={() => {
                if (item.tab) navigation.navigate(item.tab as never);
                // Sub-pages live inside every tab's stack — open them in the active tab.
                else (navigation.navigate as any)(activeTab.name, { screen: item.route });
              }}
            >
              <MaterialCommunityIcons name={item.icon} size={20} color={color} />
              <AppText size={8} color={color} style={{ marginTop: 2 }} numberOfLines={1}>
                {item.label}
              </AppText>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

// Sub-pages shared by every tab's stack. Declaring them inside each stack keeps the
// bottom tab bar visible while the user navigates to detail pages (passport, roster…).
function SubPages() {
  return (
    <>
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Passport" component={PassportScreen} />
      <Stack.Screen name="Challenge" component={Challenge30Screen} />
      <Stack.Screen name="MatchPrep" component={MatchDayPrepScreen} />
      <Stack.Screen name="Reflection" component={ReflectionScreen} />
      <Stack.Screen name="Evaluation" component={EvaluationScreen} />
      <Stack.Screen name="Lineup" component={LineupScreen} />
      <Stack.Screen name="Roster" component={RosterScreen} />
      <Stack.Screen name="NoteToCoach" component={NoteToCoachScreen} />
      <Stack.Screen name="Privacy" component={PrivacyPolicyScreen} />
      <Stack.Screen name="Terms" component={TermsScreen} />
    </>
  );
}

// Stable stack components (defined once) so toggling unrelated settings/theme never
// remounts the navigators or loses navigation state. Theme is read inside for bg.
function makeStack(rootName: keyof AppStackParamList, RootComponent: React.ComponentType<any>) {
  return function TabStack() {
    const { c } = useTheme();
    return (
      <Stack.Navigator
        initialRouteName={rootName}
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg } }}
      >
        <Stack.Screen name={rootName} component={RootComponent} />
        {SubPages()}
      </Stack.Navigator>
    );
  };
}

const HomeStack = makeStack("Home", HomeScreen);
const CounterStack = makeStack("Counter", TouchCounterScreen);
const StatsStack = makeStack("Stats", StatsScreen);
const CoachStack = makeStack("Coach", AICoachScreen);
const SettingsStack = makeStack("Settings", SettingsScreen);

export function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <ScrollableTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Counter" component={CounterStack} options={{ title: "Counter" }} />
      <Tab.Screen name="Stats" component={StatsStack} />
      <Tab.Screen name="Coach" component={CoachStack} options={{ title: "Coach" }} />
      <Tab.Screen name="Settings" component={SettingsStack} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  barWrap: { borderTopWidth: 0.5 },
  barContent: { paddingHorizontal: 6, paddingTop: 6, alignItems: "center" },
  item: { width: 60, alignItems: "center", justifyContent: "center", paddingVertical: 2 },
});
