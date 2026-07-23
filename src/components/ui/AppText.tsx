import React from "react";
import { Text, TextProps } from "react-native";
import { useTheme } from "../../theme/ThemeProvider";
import { fonts } from "../../theme/typography";

type Variant = "body" | "medium" | "semibold" | "condensed" | "condensedBold" | "condensedBlack";

interface AppTextProps extends TextProps {
  variant?: Variant;
  color?: string;
  size?: number;
  muted?: boolean;
  center?: boolean;
  uppercase?: boolean;
  spacing?: number;
}

const variantFont: Record<Variant, string> = {
  body: fonts.body,
  medium: fonts.bodyMedium,
  semibold: fonts.bodySemiBold,
  condensed: fonts.condensed,
  condensedBold: fonts.condensedBold,
  condensedBlack: fonts.condensedBlack,
};

export function AppText({
  variant = "body",
  color,
  size,
  muted,
  center,
  uppercase,
  spacing,
  style,
  ...rest
}: AppTextProps) {
  const { c } = useTheme();
  return (
    <Text
      {...rest}
      style={[
        { color: c.white, fontSize: 13 },
        { fontFamily: variantFont[variant] },
        color ? { color } : null,
        muted ? { color: c.muted } : null,
        size ? { fontSize: size } : null,
        center ? { textAlign: "center" } : null,
        uppercase ? { textTransform: "uppercase" } : null,
        spacing != null ? { letterSpacing: spacing } : null,
        style,
      ]}
    />
  );
}
