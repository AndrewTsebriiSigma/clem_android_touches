import React from "react";
import { View, ViewStyle } from "react-native";
import { useTheme } from "../../theme/ThemeProvider";
import { radius } from "../../theme/spacing";
import { AppText } from "./AppText";

interface StatCardProps {
  label: string;
  value: string | number;
  valueColor?: string;
  style?: ViewStyle;
  wide?: boolean;
}

export function StatCard({ label, value, valueColor, style, wide }: StatCardProps) {
  const { c } = useTheme();
  return (
    <View
      style={[
        {
          flex: 1,
          backgroundColor: c.card,
          borderWidth: 0.5,
          borderColor: c.border,
          borderRadius: radius.md,
          padding: 12,
          gap: 3,
        },
        wide && { width: "100%" },
        style,
      ]}
    >
      <AppText size={9} muted uppercase spacing={0.9}>
        {label}
      </AppText>
      <AppText variant="condensedBlack" size={28} color={valueColor ?? c.orange} style={{ lineHeight: 30, marginTop: 2 }}>
        {value}
      </AppText>
    </View>
  );
}
