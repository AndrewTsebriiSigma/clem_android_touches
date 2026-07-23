import React, { useMemo, useState } from "react";
import { View, ScrollView, StyleSheet, Pressable, Image, Alert } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { radius } from "../theme/spacing";
import { AppText } from "../components/ui/AppText";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { useApp } from "../context/AppProvider";
import { resetAllData } from "../storage";
import { FAQS } from "../lib/faq";

type RowProps = {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  iconBg: string;
  iconColor: string;
  name: string;
  sub: string;
  onPress?: () => void;
  right?: React.ReactNode;
};

export function SettingsScreen() {
  const navigation = useNavigation<any>();
  const { c, isDark, toggle } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const { profile, settings, saveSettings, refresh } = useApp();

  function confirmReset() {
    Alert.alert(
      "Reset all app data?",
      "This permanently deletes your profile, sessions, reflections, evaluations and all saved data on this device. Your Player Stats are kept.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await resetAllData();
            await refresh();
          },
        },
      ],
    );
  }

  const footLabel =
    profile.activeFooter === "left" ? "Left Footer" : profile.activeFooter === "right" ? "Right Footer" : "Foot not set";

  return (
    <ScreenWrapper showAppHeader>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile card */}
        <View style={styles.profile}>
          <View style={styles.photo}>
            {profile.photoUri ? (
              <Image source={{ uri: profile.photoUri }} style={styles.photoImg} />
            ) : (
              <MaterialCommunityIcons name="account" size={26} color={c.muted} />
            )}
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="condensedBold" size={18} uppercase>
              {profile.fullName || "Player Name"}
            </AppText>
            <AppText size={10} muted>
              {[profile.club, profile.position, footLabel].filter(Boolean).join(" · ")}
            </AppText>
          </View>
        </View>

        <SettingsTitle styles={styles}>Account</SettingsTitle>
        <Row styles={styles} icon="account-edit" iconBg={c.orangeBg} iconColor={c.orange} name="Player Registration" sub="Edit your profile" onPress={() => navigation.navigate("Register")} chevron />
        <Row styles={styles} icon="chart-bar" iconBg={c.blueBg} iconColor={c.blueLight} name="Player Stats" sub="Lifetime stats" onPress={() => navigation.navigate("Stats")} chevron />
        <Row styles={styles} icon="card-account-details-outline" iconBg={c.purpleBg} iconColor={c.purple} name="Player Passport" sub="Digital ID card" onPress={() => navigation.navigate("Passport")} chevron />

        <SettingsTitle styles={styles}>Preferences</SettingsTitle>
        <Row
          styles={styles}
          icon="bell-outline"
          iconBg={c.greenBg}
          iconColor={c.green}
          name="Notifications"
          sub="Session reminders"
          right={<Toggle styles={styles} on={settings.notifications} onToggle={() => saveSettings({ ...settings, notifications: !settings.notifications })} />}
        />
        <Row
          styles={styles}
          icon={isDark ? "weather-night" : "white-balance-sunny"}
          iconBg={c.purpleBg}
          iconColor={c.purple}
          name={isDark ? "Dark mode" : "Light mode"}
          sub="Switch between dark & light themes"
          right={<Toggle styles={styles} on={isDark} onToggle={toggle} />}
        />

        <SettingsTitle styles={styles}>Data & Privacy</SettingsTitle>
        <Row
          styles={styles}
          icon="cellphone-check"
          iconBg={c.greenBgSoft}
          iconColor={c.green}
          name="Data stored on-device"
          sub="All data stays on your phone"
          right={<MaterialCommunityIcons name="check" size={16} color={c.green} />}
        />
        <Row styles={styles} icon="lock-outline" iconBg={c.blueBg} iconColor={c.blueLight} name="Privacy Policy" sub="TOUCHES™ · Footballer Athletics" onPress={() => navigation.navigate("Privacy")} chevron />
        <Row styles={styles} icon="file-document-outline" iconBg={c.purpleBg} iconColor={c.purple} name="Terms of Use" sub="User agreement & COPPA" onPress={() => navigation.navigate("Terms")} chevron />
        <Row styles={styles} icon="delete-outline" iconBg={c.redBg} iconColor={c.red} name="Reset All App Data" sub="Erases everything except your stats" onPress={confirmReset} chevron />

        <SettingsTitle styles={styles}>FAQ — Touches™</SettingsTitle>
        <View style={styles.faqWrap}>
          {FAQS.map((f, i) => (
            <FaqItem key={i} styles={styles} q={f.q} a={f.a} last={i === FAQS.length - 1} />
          ))}
        </View>

        <Pressable style={styles.about} onPress={() => navigation.navigate("Home")}>
          <View style={[styles.icon, { backgroundColor: c.orangeBg }]}>
            <MaterialCommunityIcons name="information-outline" size={16} color={c.orange} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText size={13} variant="medium">
              TOUCHES™ App 2
            </AppText>
            <AppText size={10} muted>
              Version 1.0 · © 2026 Footballer Athletics™ · Tap for Home
            </AppText>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={16} color={c.muted} />
        </Pressable>
        <View style={{ height: 12 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

function SettingsTitle({ styles, children }: { styles: ReturnType<typeof makeStyles>; children: React.ReactNode }) {
  return (
    <AppText variant="condensedBold" size={10} uppercase spacing={2} muted style={styles.sectionTitle}>
      {children}
    </AppText>
  );
}

function Row({
  styles,
  icon,
  iconBg,
  iconColor,
  name,
  sub,
  onPress,
  right,
  chevron,
}: RowProps & { styles: ReturnType<typeof makeStyles>; chevron?: boolean }) {
  const { c } = useTheme();
  return (
    <Pressable style={styles.row} onPress={onPress} disabled={!onPress}>
      <View style={[styles.icon, { backgroundColor: iconBg }]}>
        <MaterialCommunityIcons name={icon} size={16} color={iconColor} />
      </View>
      <View style={{ flex: 1 }}>
        <AppText size={13} variant="medium">
          {name}
        </AppText>
        <AppText size={10} muted>
          {sub}
        </AppText>
      </View>
      {right ?? (chevron ? <MaterialCommunityIcons name="chevron-right" size={16} color={c.muted} /> : null)}
    </Pressable>
  );
}

function FaqItem({ styles, q, a, last }: { styles: ReturnType<typeof makeStyles>; q: string; a: string; last?: boolean }) {
  const { c } = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <Pressable onPress={() => setOpen((o) => !o)} style={[styles.faqItem, !last && styles.faqDivider]}>
      <View style={styles.faqQRow}>
        <AppText size={12} variant="medium" style={{ flex: 1, paddingRight: 8 }}>
          {q}
        </AppText>
        <MaterialCommunityIcons name={open ? "chevron-up" : "chevron-down"} size={16} color={c.muted} />
      </View>
      {open ? (
        <AppText size={11} muted style={{ marginTop: 6, lineHeight: 16 }}>
          {a}
        </AppText>
      ) : null}
    </Pressable>
  );
}

function Toggle({ styles, on, onToggle, disabled }: { styles: ReturnType<typeof makeStyles>; on: boolean; onToggle?: () => void; disabled?: boolean }) {
  return (
    <Pressable disabled={disabled} onPress={onToggle} style={[styles.toggle, on && styles.toggleOn]}>
      <View style={[styles.knob, on && styles.knobOn]} />
    </Pressable>
  );
}

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    profile: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      marginHorizontal: 10,
      marginTop: 10,
      marginBottom: 6,
      padding: 12,
      borderRadius: radius.lg,
      backgroundColor: c.card,
    },
    photo: {
      width: 52,
      height: 52,
      borderRadius: 26,
      backgroundColor: c.overlay,
      borderWidth: 0.5,
      borderColor: c.borderStrong,
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    },
    photoImg: { width: 52, height: 52, borderRadius: 26 },
    sectionTitle: { paddingHorizontal: 14, paddingTop: 12, paddingBottom: 5 },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      marginHorizontal: 10,
      marginBottom: 2,
      paddingVertical: 11,
      paddingHorizontal: 12,
      borderRadius: radius.md,
      backgroundColor: c.card,
    },
    icon: { width: 32, height: 32, borderRadius: 8, alignItems: "center", justifyContent: "center" },
    toggle: {
      width: 38,
      height: 22,
      borderRadius: 11,
      backgroundColor: c.card2,
      borderWidth: 0.5,
      borderColor: c.border,
      justifyContent: "center",
      padding: 3,
    },
    toggleOn: { backgroundColor: c.orange },
    knob: { width: 16, height: 16, borderRadius: 8, backgroundColor: "#fff" },
    knobOn: { alignSelf: "flex-end" },
    about: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      marginHorizontal: 10,
      marginTop: 8,
      paddingVertical: 11,
      paddingHorizontal: 12,
      borderRadius: radius.md,
      backgroundColor: c.card,
    },
    faqWrap: { marginHorizontal: 10, paddingHorizontal: 12, borderRadius: radius.md, backgroundColor: c.card },
    faqItem: { paddingVertical: 11 },
    faqDivider: { borderBottomWidth: 0.5, borderBottomColor: c.border },
    faqQRow: { flexDirection: "row", alignItems: "center" },
  });
}
