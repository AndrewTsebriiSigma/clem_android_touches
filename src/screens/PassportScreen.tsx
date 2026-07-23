import React, { useEffect, useMemo, useState } from "react";
import { View, ScrollView, StyleSheet, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { radius } from "../theme/spacing";
import { AppText } from "../components/ui/AppText";
import { Button } from "../components/ui/Button";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { ScreenHeader } from "../components/layout/ScreenHeader";
import { useApp } from "../context/AppProvider";
import { getPassportSerial } from "../storage";
import { exportPdf, shareText } from "../services/pdfService";
import { passportPdfHtml, loadPhotoDataUri } from "../services/pdfTemplates";

export function PassportScreen() {
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const { profile, career } = useApp();
  const [serial, setSerial] = useState("FA-2026-PL-001");

  useEffect(() => {
    getPassportSerial().then(setSerial);
  }, []);

  const footLabel =
    profile.activeFooter === "left" ? "Left Footer" : profile.activeFooter === "right" ? "Right Footer" : "Foot not set";

  const rows: [string, string][] = [
    ["Date of Birth", profile.dob || "—"],
    ["Place of Birth", profile.placeOfBirth || "—"],
    ["Country", profile.country || "—"],
    ["Club", profile.club || "—"],
    ["Team", profile.team || "—"],
    ["Position", profile.position || "—"],
    ["Favourite Team", profile.favouriteTeam || "—"],
    ["Favourite Player", profile.favouritePlayer || "—"],
    ["Instagram", profile.instagram || "—"],
    ["Level", profile.level || "—"],
    ["Division", profile.division || "—"],
  ];

  async function pdf() {
    const photoDataUri = await loadPhotoDataUri(profile.photoUri);
    await exportPdf(
      `TOUCHES Player Passport · ${serial}`,
      passportPdfHtml({ profile, career, serial, photoDataUri }),
    );
  }

  async function share() {
    await shareText(
      `TOUCHES Player Passport\n${profile.fullName || "Player"} · ${footLabel}\n${[profile.club, profile.position, profile.country].filter(Boolean).join(" · ")}\nLifetime touches: ${career.tch} · Goals: ${career.gls}\n${serial}`,
    );
  }

  return (
    <ScreenWrapper showAppHeader>
      <ScreenHeader title="Player Passport" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 14 }}>
        <View style={styles.cardWrap}>
          <LinearGradient colors={[c.orange, "#C43D10"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
            <View style={styles.photo}>
              {profile.photoUri ? (
                <Image source={{ uri: profile.photoUri }} style={styles.photoImg} />
              ) : (
                <MaterialCommunityIcons name="account" size={24} color="rgba(255,255,255,0.7)" />
              )}
            </View>
            <View style={{ flex: 1 }}>
              <AppText size={7} variant="semibold" uppercase spacing={2} color="rgba(255,255,255,0.7)">
                TOUCHES™ · Footballer Athletics™
              </AppText>
              <AppText variant="condensedBlack" size={18} uppercase color="#fff" style={{ lineHeight: 18 }}>
                {profile.fullName || "Player Name"}
              </AppText>
              <AppText size={9} color="rgba(255,255,255,0.78)" style={{ marginTop: 2 }}>
                {[profile.club, profile.position, profile.country].filter(Boolean).join(" · ") || "Club · Position"}
              </AppText>
              <View style={styles.footBadge}>
                <MaterialCommunityIcons name="shoe-cleat" size={11} color="#fff" />
                <AppText variant="condensedBold" size={9} uppercase spacing={0.8} color="#fff">
                  {footLabel}
                </AppText>
              </View>
            </View>
          </LinearGradient>

          <View style={styles.body}>
            {rows.map(([k, v]) => (
              <View key={k} style={styles.bodyRow}>
                <AppText size={9} muted uppercase spacing={0.6}>
                  {k}
                </AppText>
                <AppText size={11} variant="medium" style={{ maxWidth: "60%", textAlign: "right" }}>
                  {v}
                </AppText>
              </View>
            ))}
          </View>

          <View style={styles.cardFooter}>
            <AppText variant="condensedBold" size={9} uppercase spacing={1} color="rgba(255,255,255,0.55)">
              TOUCHES™ Player Passport
            </AppText>
            <AppText size={9} color="rgba(255,255,255,0.45)" style={{ fontVariant: ["tabular-nums"] }}>
              {serial}
            </AppText>
          </View>
        </View>

        <View style={styles.statRow}>
          <MiniStat label="Lifetime Touches" value={career.tch} color={c.orange} />
          <MiniStat label="Goals" value={career.gls} color={c.green} />
          <MiniStat label="Games" value={career.gms} color={c.blueLight} />
        </View>

        <View style={styles.actionBar}>
          <Button label="Share Passport" variant="soft" icon="share-variant" onPress={share} flex />
          <Button label="PDF Passport" icon="file-outline" onPress={pdf} flex />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

function MiniStat({ label, value, color }: { label: string; value: number; color: string }) {
  const { c } = useTheme();
  return (
    <View style={[miniStyle.box, { backgroundColor: c.card, borderColor: c.border }]}>
      <AppText variant="condensedBlack" size={24} color={color} style={{ lineHeight: 26 }}>
        {value}
      </AppText>
      <AppText size={8} muted uppercase spacing={0.5} center>
        {label}
      </AppText>
    </View>
  );
}

const miniStyle = StyleSheet.create({
  box: { flex: 1, borderWidth: 0.5, borderRadius: radius.md, paddingVertical: 12, alignItems: "center", gap: 2 },
});

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    cardWrap: {
      marginHorizontal: 10,
      marginTop: 10,
      marginBottom: 10,
      borderRadius: radius.lg,
      overflow: "hidden",
      borderWidth: 0.5,
      borderColor: c.orangeBorder,
    },
    header: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14 },
    photo: {
      width: 60,
      height: 60,
      borderRadius: 30,
      borderWidth: 2,
      borderColor: "rgba(255,255,255,0.6)",
      backgroundColor: "rgba(255,255,255,0.15)",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    },
    photoImg: { width: 56, height: 56, borderRadius: 28 },
    footBadge: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 5 },
    body: { backgroundColor: c.card, paddingHorizontal: 12, paddingVertical: 8 },
    bodyRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 4,
      borderBottomWidth: 0.5,
      borderBottomColor: c.border,
    },
    cardFooter: {
      backgroundColor: "rgba(0,0,0,0.3)",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 12,
      paddingVertical: 7,
    },
    statRow: { flexDirection: "row", gap: 7, paddingHorizontal: 10, marginBottom: 4 },
    actionBar: { flexDirection: "row", gap: 7, paddingHorizontal: 10, paddingTop: 8 },
  });
}
