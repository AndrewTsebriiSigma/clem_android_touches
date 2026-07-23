import React from "react";
import { Pressable } from "react-native";
import { useTheme } from "../../theme/ThemeProvider";
import { AppText } from "./AppText";

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

export function Chip({ label, selected, onPress }: ChipProps) {
  const { c } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        borderWidth: 0.5,
        borderColor: selected ? "rgba(232,77,26,0.48)" : c.border,
        backgroundColor: selected ? c.orangeBg : c.card,
      }}
    >
      <AppText size={11} color={selected ? c.orange : c.muted} variant={selected ? "medium" : "body"}>
        {label}
      </AppText>
    </Pressable>
  );
}
