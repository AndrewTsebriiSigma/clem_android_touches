import React from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../../theme/ThemeProvider";
import { AppHeader } from "./AppHeader";
import { FAFooter } from "./FAFooter";

interface ScreenWrapperProps {
  children: React.ReactNode;
  /** Show the global TOUCHES top bar (tab screens). */
  showAppHeader?: boolean;
  /** Render the FA brand footer pinned at the bottom of the screen. */
  showFooter?: boolean;
  /** Kept for API compatibility; the bottom tab bar now handles safe-area insets. */
  stack?: boolean;
}

export function ScreenWrapper({
  children,
  showAppHeader = false,
  showFooter = true,
}: ScreenWrapperProps) {
  const insets = useSafeAreaInsets();
  const { c } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: insets.top }}>
      {showAppHeader ? <AppHeader /> : null}
      <View style={{ flex: 1 }}>{children}</View>
      {showFooter ? <FAFooter /> : null}
    </View>
  );
}
