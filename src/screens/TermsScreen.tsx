import React, { useMemo } from "react";
import { ScrollView, View, StyleSheet } from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { radius } from "../theme/spacing";
import { AppText } from "../components/ui/AppText";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { ScreenHeader } from "../components/layout/ScreenHeader";

function Block({ styles, title, children }: { styles: ReturnType<typeof makeStyles>; title: string; children: string }) {
  return (
    <View style={styles.block}>
      <AppText variant="condensedBold" size={13} uppercase spacing={0.6} style={{ marginBottom: 5 }}>
        {title}
      </AppText>
      <AppText size={11} muted style={{ lineHeight: 18 }}>
        {children}
      </AppText>
    </View>
  );
}

export function TermsScreen() {
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  return (
    <ScreenWrapper showAppHeader>
      <ScreenHeader title="Terms of Use" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 14 }}>
        <View style={styles.block}>
          <AppText variant="condensedBold" size={13} uppercase style={{ marginBottom: 5 }}>
            TOUCHES™ Terms of Service
          </AppText>
          <AppText size={11} muted style={{ lineHeight: 18 }}>
            © 2026 Coach Clem Murdock – Footballer Athletics™ All Rights Reserved. Effective Date: January 1, 2026.
          </AppText>
        </View>

        <Block styles={styles} title="2.1 Acceptance of Terms">
          By downloading, accessing, or using Touches™, you agree to these Terms. If you do not agree, do not use the app.
        </Block>
        <Block styles={styles} title="2.2 Purpose of the App">
          Touches™ is an educational and development tool designed to support football training, reflection, and player development analysis. Touches™ is NOT a medical tool, a scouting guarantee, or a performance prediction system.
        </Block>
        <Block styles={styles} title="2.3 User Responsibilities">
          You agree to: enter accurate information, use the app lawfully, supervise minors using the app, and not misuse, reverse-engineer, or copy the app.
        </Block>
        <Block styles={styles} title="2.4 Prohibited Use">
          You may not: use Touches™ for unlawful purposes, attempt to extract source code or data, resell, sublicense, or distribute the app, or upload harmful or offensive content.
        </Block>
        <Block styles={styles} title="2.5 Intellectual Property">
          All content, layout, logic, scoring systems, visuals, and structure are the exclusive property of Footballer Athletics™. Unauthorized reproduction, resale, or redistribution is strictly prohibited.
        </Block>
        <Block styles={styles} title="2.6 Termination">
          We reserve the right to suspend or terminate access for violations of these Terms.
        </Block>
        <Block styles={styles} title="2.7 Disclaimer of Warranties">
          Touches™ is provided "AS IS" without warranties of any kind. We do not guarantee uninterrupted service or error-free operation.
        </Block>
        <Block styles={styles} title="2.8 Limitation of Liability">
          Footballer Athletics™ shall not be liable for: loss of data, missed performance outcomes, coaching or selection decisions, or injuries or training outcomes.
        </Block>
        <Block styles={styles} title="2.9 Governing Law">
          These Terms are governed by applicable law, without regard to conflict of law principles.
        </Block>
        <Block styles={styles} title="Data Ownership">
          All data you enter into Touches™ belongs to you. It is stored on your device and is never sold or shared without your permission.
        </Block>
        <Block styles={styles} title="Copyright & Trademark">
          © 2026 Clem Murdock – Footballer Athletics™ All rights reserved. Touches™, Footballer Athletics™, PlayLikeU™, and all associated designs, systems, and terminology are protected intellectual property. This app is not affiliated with FIFA, UEFA, Apple, Google, or any football federation.
        </Block>
        <Block styles={styles} title="Medical & Performance Disclaimer">
          Touches™ does not provide medical, fitness, or professional coaching advice. Always consult qualified professionals for medical concerns, injury management, and training load decisions.
        </Block>
        <Block styles={styles} title="Updates & Contact">
          We may update these terms from time to time. Continued use of the app constitutes acceptance of updates. Footballer Athletics™ TOUCHES · Founder: Coach Clem Murdock · Email: footballerathletics@gmail.com · © 2026 All Rights Reserved.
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
  });
}
