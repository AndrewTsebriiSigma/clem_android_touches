import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../../theme/ThemeProvider";
import { AppText } from "../ui/AppText";

interface ScreenHeaderProps {
  title: string;
  badge?: string;
  badgeColor?: string;
  right?: React.ReactNode;
}

export function ScreenHeader({ title, badge, badgeColor, right }: ScreenHeaderProps) {
  const navigation = useNavigation<any>();
  const { c } = useTheme();
  const bColor = badgeColor ?? c.orange;
  return (
    <View>
      <View style={styles.row}>
        <Pressable
          style={styles.back}
          onPress={() =>
            navigation.canGoBack() ? navigation.goBack() : navigation.navigate("Tabs", { screen: "Home" })
          }
          hitSlop={8}
        >
          <MaterialCommunityIcons name="arrow-left" size={15} color={c.orange} />
          <AppText color={c.orange} size={12}>
            Back
          </AppText>
        </Pressable>
        {badge ? (
          <View style={[styles.badge, { borderColor: bColor, backgroundColor: bColor + "22" }]}>
            <AppText variant="semibold" size={9} uppercase spacing={1.4} color={bColor}>
              {badge}
            </AppText>
          </View>
        ) : (
          right ?? null
        )}
      </View>
      <AppText variant="condensedBold" size={19} uppercase spacing={0.8} style={styles.title}>
        {title}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  back: { flexDirection: "row", alignItems: "center", gap: 4, paddingVertical: 4 },
  badge: { borderWidth: 0.5, borderRadius: 20, paddingHorizontal: 9, paddingVertical: 3 },
  title: { paddingHorizontal: 16, paddingTop: 3, paddingBottom: 8 },
});
