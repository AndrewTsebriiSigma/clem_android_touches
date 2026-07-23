import React, { useEffect, useMemo, useState } from "react";
import { View, ScrollView, StyleSheet, TextInput, Pressable } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { AppText } from "../components/ui/AppText";
import { Button } from "../components/ui/Button";
import { Chip } from "../components/ui/Chip";
import { PlayerCard } from "../components/ui/PlayerCard";
import { Slider } from "../components/ui/Slider";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { ScreenHeader } from "../components/layout/ScreenHeader";
import { REFLECTION_SKILLS, REFLECTION_SLIDERS } from "../lib/constants";
import { getReflection, saveReflection, emptyReflection } from "../storage";
import { exportPdf } from "../services/pdfService";
import type { Reflection } from "../types";

export function ReflectionScreen() {
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const [state, setState] = useState<Reflection>(emptyReflection);

  useEffect(() => {
    getReflection().then(setState);
  }, []);

  function persist(next: Reflection) {
    setState(next);
    saveReflection(next);
  }

  function toggleSkill(skill: string) {
    const skills = state.skills.includes(skill)
      ? state.skills.filter((s) => s !== skill)
      : [...state.skills, skill];
    persist({ ...state, skills });
  }

  function setRating(name: string, v: number) {
    persist({ ...state, ratings: { ...state.ratings, [name]: v } });
  }

  async function savePdf() {
    const skills = state.skills.length ? state.skills.join(", ") : "-";
    const sliders = REFLECTION_SLIDERS.map(
      (s) => `<div class="row"><span class="k">${s}</span><span class="v">${state.ratings[s] ?? 7}/10</span></div>`,
    ).join("");
    const html = `
      <h2>Reflection</h2>
      <div class="row"><span class="k">Did well</span><span class="v">${skills}</span></div>
      <div class="row"><span class="k">Achieved goal</span><span class="v">${state.achievedGoal || "-"}</span></div>
      <div class="row"><span class="k">Would change</span><span class="v">${state.whatToChange || "-"}</span></div>
      <div class="row"><span class="k">Learned</span><span class="v">${state.whatLearned || "-"}</span></div>
      <h2>Performance</h2>${sliders}`;
    await exportPdf("Player Reflection", html);
  }

  return (
    <ScreenWrapper showAppHeader>
      <ScreenHeader title="Player Reflection" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <PlayerCard showMeta />
        <View style={styles.block}>
          <AppText variant="semibold" size={10} uppercase spacing={1} muted style={{ marginBottom: 7 }}>
            What did you do well?
          </AppText>
          <View style={styles.chips}>
            {REFLECTION_SKILLS.map((s) => (
              <Chip key={s} label={s} selected={state.skills.includes(s)} onPress={() => toggleSkill(s)} />
            ))}
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.block}>
          <Question styles={styles} label="Did you achieve your goal?" value={state.achievedGoal} onChange={(t) => setState((s) => ({ ...s, achievedGoal: t }))} onBlur={() => saveReflection(state)} placeholder="Describe your match goal and outcome…" />
          <Question styles={styles} label="What would you change?" value={state.whatToChange} onChange={(t) => setState((s) => ({ ...s, whatToChange: t }))} onBlur={() => saveReflection(state)} placeholder="Be honest with yourself…" />
          <Question styles={styles} label="What did you learn?" value={state.whatLearned} onChange={(t) => setState((s) => ({ ...s, whatLearned: t }))} onBlur={() => saveReflection(state)} placeholder="Your key takeaway from today…" />
        </View>

        <View style={styles.divider} />

        <View style={styles.block}>
          <AppText variant="semibold" size={10} uppercase spacing={1} muted style={{ marginBottom: 11 }}>
            Rate your performance 1–10
          </AppText>
          {REFLECTION_SLIDERS.map((s) => (
            <SliderRow
              key={s}
              styles={styles}
              label={s}
              value={state.ratings[s] ?? 7}
              onChange={(nv) => setRating(s, nv)}
            />
          ))}
        </View>

        <View style={styles.actionBar}>
          <Button label="Reset" variant="ghost" icon="refresh" onPress={() => persist(emptyReflection)} flex />
          <Button label="Save PDF" icon="file-download-outline" onPress={savePdf} flex />
        </View>
        <View style={{ height: 8 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

function SliderRow({
  styles,
  label,
  value,
  onChange,
}: {
  styles: ReturnType<typeof makeStyles>;
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  const { c } = useTheme();
  const clamp = (v: number) => Math.max(0, Math.min(10, v));
  return (
    <View style={styles.sliderRow}>
      <View style={styles.sliderLabelRow}>
        <AppText size={12} variant="medium">
          {label}
        </AppText>
        <AppText variant="condensedBold" size={15} color={c.orange}>
          {value}
        </AppText>
      </View>
      <View style={styles.sliderControls}>
        <Pressable hitSlop={8} style={styles.stepBtn} onPress={() => onChange(clamp(value - 1))}>
          <MaterialCommunityIcons name="minus" size={16} color={c.muted} />
        </Pressable>
        <Slider value={value} max={10} onChange={onChange} />
        <Pressable hitSlop={8} style={styles.stepBtn} onPress={() => onChange(clamp(value + 1))}>
          <MaterialCommunityIcons name="plus" size={16} color={c.muted} />
        </Pressable>
      </View>
    </View>
  );
}

function Question({
  styles,
  label,
  value,
  onChange,
  onBlur,
  placeholder,
}: {
  styles: ReturnType<typeof makeStyles>;
  label: string;
  value: string;
  onChange: (t: string) => void;
  onBlur: () => void;
  placeholder: string;
}) {
  const { c } = useTheme();
  return (
    <View style={{ marginBottom: 4 }}>
      <AppText variant="semibold" size={10} uppercase spacing={1} muted style={{ marginBottom: 7, marginTop: 4 }}>
        {label}
      </AppText>
      <TextInput
        value={value}
        onChangeText={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        placeholderTextColor={c.placeholder}
        multiline
        style={styles.textarea}
      />
    </View>
  );
}

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    block: { paddingHorizontal: 14, paddingTop: 5, paddingBottom: 8 },
    chips: { flexDirection: "row", flexWrap: "wrap", gap: 5 },
    divider: { height: 0.5, backgroundColor: c.border, marginHorizontal: 10 },
    textarea: {
      backgroundColor: c.card,
      borderWidth: 0.5,
      borderColor: c.border,
      borderRadius: 9,
      padding: 10,
      minHeight: 52,
      color: c.white,
      fontFamily: fonts.body,
      fontSize: 12,
      textAlignVertical: "top",
      marginBottom: 9,
    },
    sliderRow: { marginBottom: 10 },
    sliderLabelRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
    sliderControls: { flexDirection: "row", alignItems: "center", gap: 8 },
    stepBtn: {
      width: 32,
      height: 32,
      borderRadius: 8,
      borderWidth: 0.5,
      borderColor: c.border,
      backgroundColor: c.card,
      alignItems: "center",
      justifyContent: "center",
    },
    actionBar: { flexDirection: "row", gap: 7, paddingHorizontal: 10, paddingTop: 8 },
  });
}
