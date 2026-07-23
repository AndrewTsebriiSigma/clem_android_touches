import React, { useMemo } from "react";
import { ScrollView, View, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { radius } from "../theme/spacing";
import { AppText } from "../components/ui/AppText";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { ScreenHeader } from "../components/layout/ScreenHeader";

function Block({
  styles,
  title,
  children,
  accent,
}: {
  styles: ReturnType<typeof makeStyles>;
  title: string;
  children: string;
  accent?: string;
}) {
  const { c } = useTheme();
  return (
    <View style={[styles.block, accent ? { borderColor: accent } : null]}>
      <AppText variant="condensedBold" size={13} uppercase spacing={0.6} color={accent || c.white} style={{ marginBottom: 5 }}>
        {title}
      </AppText>
      <AppText size={11} muted style={{ lineHeight: 18 }}>
        {children}
      </AppText>
    </View>
  );
}

export function PrivacyPolicyScreen() {
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  return (
    <ScreenWrapper showAppHeader>
      <ScreenHeader title="Privacy Policy" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 14 }}>
        <View style={styles.block}>
          <View style={styles.badge}>
            <MaterialCommunityIcons name="check" size={10} color={c.green} />
            <AppText size={9} variant="semibold" uppercase spacing={1} color={c.green}>
              COPPA Compliant
            </AppText>
          </View>
          <AppText variant="condensedBold" size={13} uppercase style={{ marginBottom: 5 }}>
            TOUCHES™ App Privacy Policy
          </AppText>
          <AppText size={11} muted style={{ lineHeight: 18 }}>
            © 2026 Coach Clem Murdock – Footballer Athletics™ All Rights Reserved. Effective Date: January 1, 2026 · Last Updated: January 1, 2026.
          </AppText>
        </View>

        <Block styles={styles} title="1.1 Introduction">
          Touches™ (“we,” “our,” “us”) is a player development and match reflection application operated by Footballer Athletics™, founded by Coach Clem Murdock. This Privacy Policy explains how we collect, use, store, and protect information when you use the Touches™ mobile application. By using Touches™, you agree to the collection and use of information in accordance with this policy.
        </Block>
        <Block styles={styles} title="1.2 Information We Collect">
          Information You Provide Directly: Player name or nickname, age group (if entered), team, club, position, and match details, player reflections, evaluations, and notes, data entered into stats, grades, and evaluations, and PDF exports you choose to generate. Automatically Collected Information: app usage analytics (non-identifying), device type and operating system, and app performance and crash data.
        </Block>
        <Block styles={styles} title="What we do NOT collect" accent={c.green}>
          Biometric data · GPS location tracking · Contact lists · Photos, audio, or video recordings. Photos you add stay on your device.
        </Block>
        <Block styles={styles} title="1.3 Children's Privacy (COPPA)">
          Touches™ is designed for football development and may be used by players under 13 only with parental or coach supervision. We do not knowingly collect personal contact information from children. All player data is entered manually by the user, parent, or coach. If you believe a child's personal information has been collected improperly, contact us immediately for removal.
        </Block>
        <Block styles={styles} title="1.4 How We Use Information">
          We use collected information to: enable player stat tracking and evaluations, generate PDFs and reports, improve app functionality and performance, provide technical support, and maintain app security and integrity. We do not collect, sell, or rent user data.
        </Block>
        <Block styles={styles} title="1.5 Data Storage & Security">
          All player data is stored locally on your device. We take reasonable measures to prevent unauthorized access using industry-standard protections. No system is 100% secure; use of the app is at your own risk.
        </Block>
        <Block styles={styles} title="1.6 Data Sharing">
          We do not share personal data with third parties except: when required by law, to protect legal rights and app security, or with service providers strictly necessary to operate the app.
        </Block>
        <Block styles={styles} title="1.7 Data Retention">
          Data is NOT retained beyond what is necessary for app functionality. Users may request deletion at any time.
        </Block>
        <Block styles={styles} title="1.8 Your Rights (GDPR / CCPA)">
          You have the right to: access your data, request correction or deletion, withdraw consent, and request a copy of stored data.
        </Block>
        <Block styles={styles} title="Data Deletion (App Store Required)">
          Users may request deletion of their data at any time. Open the Touches™ app, go to Settings → Reset All App Data, or email footballerathletics@gmail.com. Requests are processed within 30 days.
        </Block>
        <Block styles={styles} title="1.9 Contact">
          Email: footballerathletics@gmail.com · Subject Line: Touches App – Privacy Request. Footballer Athletics™ TOUCHES · Founder: Coach Clem Murdock.
        </Block>
      </ScrollView>
    </ScreenWrapper>
  );
}

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    block: {
      marginHorizontal: 10,
      marginTop: 8,
      backgroundColor: c.card,
      borderWidth: 0.5,
      borderColor: c.border,
      borderRadius: radius.md,
      padding: 14,
    },
    badge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      alignSelf: "flex-start",
      backgroundColor: c.greenBgSoft,
      borderWidth: 0.5,
      borderColor: "rgba(77,186,111,0.3)",
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 20,
      marginBottom: 8,
    },
  });
}
