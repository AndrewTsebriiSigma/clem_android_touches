import React from "react";
import { useTheme } from "../../theme/ThemeProvider";
import { AppText } from "./AppText";

export function SectionTitle({ children }: { children: React.ReactNode }) {
  const { c } = useTheme();
  return (
    <AppText
      variant="condensedBold"
      size={11}
      color={c.muted}
      uppercase
      spacing={2}
      style={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 6 }}
    >
      {children}
    </AppText>
  );
}
