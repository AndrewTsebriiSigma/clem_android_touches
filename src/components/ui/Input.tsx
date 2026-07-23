import React from "react";
import { View, TextInput, StyleSheet, TextInputProps, ViewStyle } from "react-native";
import { useTheme } from "../../theme/ThemeProvider";
import { radius } from "../../theme/spacing";
import { fonts } from "../../theme/typography";
import { AppText } from "./AppText";

interface InputProps extends TextInputProps {
  label?: string;
  containerStyle?: ViewStyle;
}

export function Input({ label, containerStyle, style, ...rest }: InputProps) {
  const { c } = useTheme();
  return (
    <View style={[styles.group, containerStyle]}>
      {label ? (
        <AppText variant="semibold" size={9} muted uppercase spacing={1.4} style={styles.label}>
          {label}
        </AppText>
      ) : null}
      <TextInput
        placeholderTextColor={c.placeholder}
        style={[
          styles.input,
          { backgroundColor: c.inputBg, borderColor: c.border, color: c.white },
          style,
        ]}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: 3, flex: 1 },
  label: { marginBottom: 1 },
  input: {
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 9,
    fontFamily: fonts.body,
    fontSize: 13,
  },
});
