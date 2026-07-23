import React from "react";
import { View, ViewStyle, Pressable } from "react-native";
import { useTheme } from "../../theme/ThemeProvider";
import { radius } from "../../theme/spacing";

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  accent?: boolean;
}

export function Card({ children, style, onPress, accent }: CardProps) {
  const { c } = useTheme();
  const content = (
    <View
      style={[
        {
          backgroundColor: c.card,
          borderWidth: 0.5,
          borderColor: accent ? c.orangeBorder : c.border,
          borderRadius: radius.lg,
          padding: 12,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [pressed && { opacity: 0.85 }]}>
        {content}
      </Pressable>
    );
  }
  return content;
}
