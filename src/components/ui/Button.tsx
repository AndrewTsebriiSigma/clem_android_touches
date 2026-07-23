import React from "react";
import { Pressable, StyleSheet, ViewStyle, ActivityIndicator } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../../theme/ThemeProvider";
import { radius } from "../../theme/spacing";
import { AppText } from "./AppText";

type Variant = "primary" | "ghost" | "soft";

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: keyof typeof MaterialCommunityIcons.glyphMap;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  flex?: boolean;
}

export function Button({
  label,
  onPress,
  variant = "primary",
  icon,
  disabled,
  loading,
  style,
  flex,
}: ButtonProps) {
  const { c } = useTheme();
  const isPrimary = variant === "primary";
  const isSoft = variant === "soft";
  const textColor = isPrimary ? "#fff" : isSoft ? c.orange : c.white;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        flex ? { flex: 1 } : null,
        isPrimary && { backgroundColor: c.orange },
        variant === "ghost" && { backgroundColor: c.card, borderWidth: 0.5, borderColor: c.border },
        isSoft && { backgroundColor: c.orangeBg, borderWidth: 0.5, borderColor: c.orangeBorder },
        (disabled || loading) && { opacity: 0.4 },
        pressed && { opacity: 0.8 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <>
          {icon ? <MaterialCommunityIcons name={icon} size={16} color={textColor} /> : null}
          <AppText variant="semibold" color={textColor} size={13}>
            {label}
          </AppText>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: radius.sm,
  },
});
