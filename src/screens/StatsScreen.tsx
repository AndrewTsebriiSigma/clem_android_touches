import React, { useEffect, useMemo, useState } from "react";
import { View, ScrollView, StyleSheet, TextInput } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { radius } from "../theme/spacing";
import { fonts } from "../theme/typography";
import { AppText } from "../components/ui/AppText";
import { Button } from "../components/ui/Button";
import { PlayerCard } from "../components/ui/PlayerCard";
import { SectionTitle } from "../components/ui/SectionTitle";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { ScreenHeader } from "../components/layout/ScreenHeader";
import { useApp } from "../context/AppProvider";
import { exportPdf } from "../services/pdfService";
import { passportPdfHtml, loadPhotoDataUri } from "../services/pdfTemplates";
import { emptyCareer, getPassportSerial } from "../storage";
import type { CareerStats } from "../types";

type StatField = { key: keyof CareerStats; label: string };

const CAREER_FIELDS: StatField[] = [
  { key: "tch", label: "Total Touches (lifetime)" },
  { key: "gls", label: "Goals Scored" },
  { key: "gms", label: "Total Games" },
  { key: "sht", label: "Shots on Target" },
  { key: "tkl", label: "Tackles Made" },
  { key: "pen", label: "Penalties Taken" },
  { key: "cor", label: "Corner Kicks" },
  { key: "hdr", label: "Headers" },
  { key: "thr", label: "Throw-ins" },
  { key: "fk", label: "Free Kicks" },
];

const DEV_FIELDS: StatField[] = [
  { key: "yrs", label: "Years Playing" },
  { key: "hrs", label: "Hours Trained" },
  { key: "ses", label: "Total Sessions" },
  { key: "yc", label: "Yellow Cards" },
];

export function StatsScreen() {
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const { profile, career, saveCareer } = useApp();
  const [local, setLocal] = useState<CareerStats>(career);

  useEffect(() => {
    setLocal(career);
  }, [career]);

  function setField(key: keyof CareerStats, value: string) {
    const n = Math.max(0, parseInt(value || "0", 10) || 0);
    setLocal((l) => ({ ...l, [key]: n }));
  }

  function persist() {
    saveCareer(local);
  }

  async function reset() {
    setLocal(emptyCareer);
    await saveCareer(emptyCareer);
  }

  async function savePdf() {
    const serial = await getPassportSerial();
    const photoDataUri = await loadPhotoDataUri(profile.photoUri);
    await exportPdf(`TOUCHES Player Stats`, passportPdfHtml({ profile, career: local, serial, photoDataUri }));
  }

  return (
    <ScreenWrapper showAppHeader>
      <ScreenHeader title="Player Stats" right={<NeverResets />} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Player card — name, age/position, totals, dominant-foot selector and
            left/right footer registry, all inside the green box. */}
        <PlayerCard showFooters showMeta footControl />

        <SectionTitle>Career totals — tap a number to edit</SectionTitle>
        <View style={styles.grid}>
          {CAREER_FIELDS.map((f) => (
            <StatEdit key={f.key} styles={styles} field={f} value={local[f.key]} onChange={(v) => setField(f.key, v)} onBlur={persist} />
          ))}
        </View>

        <SectionTitle>Development</SectionTitle>
        <View style={styles.grid}>
          {DEV_FIELDS.map((f) => (
            <StatEdit key={f.key} styles={styles} field={f} value={local[f.key]} onChange={(v) => setField(f.key, v)} onBlur={persist} />
          ))}
        </View>

        <View style={styles.actionBar}>
          <Button label="Reset" variant="ghost" icon="refresh" onPress={reset} flex />
          <Button label="Save PDF" icon="file-download-outline" onPress={savePdf} flex />
        </View>
        <View style={{ height: 8 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

function NeverResets() {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 3 }}>
      <MaterialCommunityIcons name="cellphone-check" size={11} color={c.green} />
      <AppText size={9} color={c.green}>
        Never resets
      </AppText>
    </View>
  );
}

function StatEdit({
  styles,
  field,
  value,
  onChange,
  onBlur,
}: {
  styles: ReturnType<typeof makeStyles>;
  field: StatField;
  value: number;
  onChange: (v: string) => void;
  onBlur: () => void;
}) {
  const { c } = useTheme();
  return (
    <View style={styles.statCard}>
      <AppText size={9} muted uppercase spacing={0.9}>
        {field.label}
      </AppText>
      <TextInput
        value={String(value)}
        onChangeText={onChange}
        onBlur={onBlur}
        keyboardType="number-pad"
        selectTextOnFocus
        style={[styles.statValue, { color: c.white }]}
      />
    </View>
  );
}

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    grid: { flexDirection: "row", flexWrap: "wrap", gap: 7, paddingHorizontal: 10 },
    statCard: {
      width: "48.3%",
      backgroundColor: c.card,
      borderWidth: 0.5,
      borderColor: c.border,
      borderRadius: radius.md,
      paddingHorizontal: 12,
      paddingTop: 12,
      paddingBottom: 6,
    },
    statValue: {
      fontFamily: fonts.condensedBlack,
      fontSize: 30,
      lineHeight: 34,
      padding: 0,
      marginTop: 2,
    },
    actionBar: { flexDirection: "row", gap: 7, paddingHorizontal: 10, paddingTop: 10 },
  });
}
