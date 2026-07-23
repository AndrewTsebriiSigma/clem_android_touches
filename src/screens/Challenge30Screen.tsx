import React, { useEffect, useMemo, useState } from "react";
import { View, ScrollView, StyleSheet, Pressable, TextInput } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { radius } from "../theme/spacing";
import { fonts } from "../theme/typography";
import { AppText } from "../components/ui/AppText";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { ScreenHeader } from "../components/layout/ScreenHeader";
import { CHALLENGE_30, CHALLENGE_QUOTES } from "../lib/constants";
import { computeStreak, getChallenge, saveChallenge, emptyChallenge } from "../storage";
import { useApp, displayName } from "../context/AppProvider";
import type { ChallengeState } from "../types";

export function Challenge30Screen() {
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const { profile } = useApp();
  const [state, setState] = useState<ChallengeState>(emptyChallenge);
  const [selected, setSelected] = useState(1);
  const [reflection, setReflection] = useState("");

  useEffect(() => {
    getChallenge().then((saved) => {
      setState(saved);
      const day = Math.min(30, saved.currentDay || 1);
      setSelected(day);
      setReflection(saved.reflections[day] || "");
    });
  }, []);

  const drill = CHALLENGE_30[selected - 1];
  const streak = useMemo(() => computeStreak(state.completedDays), [state.completedDays]);
  const done = state.completedDays.includes(selected);
  const quote = CHALLENGE_QUOTES[(selected - 1) % CHALLENGE_QUOTES.length];
  const progressPct = Math.round((state.completedDays.length / 30) * 100);

  async function persist(next: ChallengeState) {
    setState(next);
    await saveChallenge(next);
  }

  async function toggleComplete() {
    const completed = done
      ? state.completedDays.filter((d) => d !== selected)
      : [...state.completedDays, selected];
    const best = computeStreak(completed).best;
    const nextDay = Math.min(30, Math.max(...completed, 0) + 1) || 1;
    await persist({
      ...state,
      completedDays: completed,
      bestStreak: Math.max(state.bestStreak, best),
      currentDay: done ? selected : nextDay,
      startDate: state.startDate || new Date().toISOString(),
    });
  }

  async function saveReflection() {
    await persist({ ...state, reflections: { ...state.reflections, [selected]: reflection } });
  }

  function pickDay(day: number) {
    setSelected(day);
    setReflection(state.reflections[day] || "");
  }

  function dayStyle(day: number) {
    if (state.completedDays.includes(day)) return styles.calDone;
    if (day === selected) return styles.calToday;
    return styles.calUp;
  }
  function dayColor(day: number) {
    if (state.completedDays.includes(day)) return c.green;
    if (day === selected) return c.orange;
    return c.muted;
  }

  return (
    <ScreenWrapper showAppHeader>
      <ScreenHeader title="30-Day Challenge" badge={`Day ${selected}`} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Soccer branding + who is taking the challenge */}
        <View style={styles.playerCard}>
          <View style={styles.ballBadge}>
            <MaterialCommunityIcons name="soccer" size={22} color={c.green} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="condensedBold" size={14} uppercase spacing={0.5}>
              Soccer Skills Challenge
            </AppText>
            <AppText size={10} muted>
              {[displayName(profile), profile.age ? `Age ${profile.age}` : null].filter(Boolean).join(" · ")}
            </AppText>
          </View>
          <MaterialCommunityIcons name="soccer-field" size={22} color={c.muted} />
        </View>

        <View style={{ alignItems: "center", paddingTop: 8 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <MaterialCommunityIcons name="soccer" size={26} color={c.green} />
            <AppText variant="condensedBlack" size={52} color={c.blue} style={{ lineHeight: 52 }}>
              {selected}
            </AppText>
          </View>
          <AppText size={10} muted>
            of 30 · {drill.name}
          </AppText>
        </View>

        <View style={styles.progBar}>
          <View style={[styles.progFill, { width: `${progressPct}%` }]} />
        </View>
        <View style={{ alignItems: "center", marginBottom: 6 }}>
          <View style={styles.streakBadge}>
            <AppText size={10} variant="semibold" color={c.orange}>
              🔥 {streak.current}-day streak · {state.completedDays.length}/30 done
            </AppText>
          </View>
        </View>

        {/* Drill card */}
        <View style={styles.drillCard}>
          <AppText variant="semibold" size={9} uppercase spacing={1.2} color={c.orange} style={{ marginBottom: 3 }}>
            Today's Drill
          </AppText>
          <AppText variant="condensedBold" size={17}>
            {drill.name}
          </AppText>
          <AppText size={11} color={c.amber} style={{ marginTop: 1 }}>
            {drill.reps} · {drill.feet}
          </AppText>
          <AppText size={11} muted style={{ marginTop: 5, lineHeight: 16 }}>
            {drill.tip}
          </AppText>
          <Pressable style={[styles.markBtn, done && styles.markDone]} onPress={toggleComplete}>
            <MaterialCommunityIcons name={done ? "check-circle" : "check"} size={14} color={done ? c.green : "#fff"} />
            <AppText variant="condensedBold" size={12} uppercase spacing={0.8} color={done ? c.green : "#fff"}>
              {done ? `Day ${selected} Complete` : `Mark Day ${selected} Complete`}
            </AppText>
          </Pressable>
        </View>

        {/* Reflection */}
        <View style={styles.reflectCard}>
          <AppText variant="semibold" size={9} uppercase spacing={1.2} muted style={{ marginBottom: 4 }}>
            Reflect
          </AppText>
          <TextInput
            value={reflection}
            onChangeText={setReflection}
            onBlur={saveReflection}
            placeholder="Write your answer here…"
            placeholderTextColor={c.placeholder}
            multiline
            style={styles.textarea}
          />
        </View>

        {/* Quote */}
        <View style={styles.quoteCard}>
          <AppText variant="condensedBold" size={14} color="#fff" style={{ fontStyle: "italic", lineHeight: 18 }}>
            “{quote}”
          </AppText>
          <AppText size={9} color="rgba(255,255,255,0.7)" style={{ marginTop: 4 }}>
            — Coach Clem Murdock · Footballer Athletics™
          </AppText>
        </View>

        {/* Calendar */}
        <AppText variant="condensedBold" size={10} uppercase spacing={2} muted style={{ paddingHorizontal: 12, paddingTop: 8, paddingBottom: 4 }}>
          Your 30-day progress
        </AppText>
        <View style={styles.calGrid}>
          {CHALLENGE_30.map((d) => (
            <Pressable key={d.day} style={[styles.calDay, dayStyle(d.day)]} onPress={() => pickDay(d.day)}>
              <AppText variant="condensedBold" size={11} color={dayColor(d.day)}>
                {d.day}
              </AppText>
            </Pressable>
          ))}
        </View>
        <View style={{ height: 12 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    playerCard: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      marginHorizontal: 10,
      marginTop: 10,
      padding: 12,
      borderRadius: radius.lg,
      backgroundColor: c.card,
      borderWidth: 0.5,
      borderColor: c.border,
    },
    ballBadge: {
      width: 38,
      height: 38,
      borderRadius: 19,
      backgroundColor: c.greenBgSoft,
      alignItems: "center",
      justifyContent: "center",
    },
    progBar: { height: 5, backgroundColor: c.card2, borderRadius: 3, marginHorizontal: 12, marginTop: 10, marginBottom: 8, overflow: "hidden" },
    progFill: { height: 5, borderRadius: 3, backgroundColor: c.blue },
    streakBadge: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: c.orangeBg,
      borderWidth: 0.5,
      borderColor: c.orangeBorder,
      paddingHorizontal: 9,
      paddingVertical: 4,
      borderRadius: 20,
    },
    drillCard: {
      backgroundColor: c.orangeBgSoft,
      borderWidth: 0.5,
      borderColor: c.orangeBorder,
      borderRadius: radius.md,
      marginHorizontal: 10,
      marginBottom: 8,
      padding: 12,
    },
    markBtn: {
      marginTop: 10,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
      backgroundColor: c.orange,
      borderRadius: radius.sm,
      paddingVertical: 9,
    },
    markDone: { backgroundColor: c.greenBgSoft, borderWidth: 0.5, borderColor: c.green },
    reflectCard: {
      backgroundColor: c.card,
      borderWidth: 0.5,
      borderColor: c.border,
      borderRadius: radius.md,
      marginHorizontal: 10,
      marginBottom: 8,
      padding: 12,
    },
    textarea: { minHeight: 52, color: c.white, fontFamily: fonts.body, fontSize: 12, textAlignVertical: "top" },
    quoteCard: { backgroundColor: c.pitch, borderRadius: radius.md, marginHorizontal: 10, marginBottom: 8, padding: 12 },
    calGrid: { flexDirection: "row", flexWrap: "wrap", gap: 6, paddingHorizontal: 10 },
    calDay: { width: "14.5%", aspectRatio: 1, borderRadius: 6, alignItems: "center", justifyContent: "center", borderWidth: 0.5 },
    calDone: { backgroundColor: c.greenBgSoft, borderColor: c.green },
    calToday: { backgroundColor: c.orangeBg, borderColor: c.orange, borderWidth: 1.5 },
    calUp: { backgroundColor: c.card2, borderColor: c.border },
  });
}
