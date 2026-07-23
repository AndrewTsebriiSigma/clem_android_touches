import React, { useEffect, useMemo, useState } from "react";
import { View, ScrollView, StyleSheet, Pressable, TextInput } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { radius } from "../theme/spacing";
import { fonts } from "../theme/typography";
import { AppText } from "../components/ui/AppText";
import { Button } from "../components/ui/Button";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { ScreenHeader } from "../components/layout/ScreenHeader";
import { MATCH_CHECKLIST, MATCH_MOODS } from "../lib/constants";
import { getMatchPrep, saveMatchPrep, emptyMatchPrep } from "../storage";
import { useApp, displayName } from "../context/AppProvider";
import { exportPdf } from "../services/pdfService";
import type { MatchPrepState } from "../types";

const PRESET_ITEMS = MATCH_CHECKLIST.reduce((n, s) => n + s.items.length, 0);

export function MatchDayPrepScreen() {
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const { profile } = useApp();
  const [state, setState] = useState<MatchPrepState>(emptyMatchPrep);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    getMatchPrep().then(setState);
  }, []);

  const totalItems = PRESET_ITEMS + state.custom.length;
  const checkedCount = useMemo(() => Object.values(state.checks).filter(Boolean).length, [state.checks]);
  const pct = totalItems ? Math.round((checkedCount / totalItems) * 100) : 0;

  function update(patch: Partial<MatchPrepState>) {
    setState((s) => ({ ...s, ...patch }));
  }
  function setMatch(key: keyof MatchPrepState["match"], value: string | boolean) {
    setState((s) => ({ ...s, match: { ...s.match, [key]: value } }));
  }
  function toggle(key: string) {
    setState((s) => ({ ...s, checks: { ...s.checks, [key]: !s.checks[key] } }));
  }

  function addTask() {
    const t = newTask.trim();
    if (!t) return;
    const next = { ...state, custom: [...state.custom, t] };
    setState(next);
    setNewTask("");
    saveMatchPrep(next);
  }
  function removeTask(i: number) {
    const key = `custom:${i}`;
    const checks = { ...state.checks };
    delete checks[key];
    const next = { ...state, custom: state.custom.filter((_, idx) => idx !== i), checks };
    setState(next);
    saveMatchPrep(next);
  }

  function persist() {
    saveMatchPrep(state);
  }

  async function exportPrep() {
    await saveMatchPrep(state);
    const sections = MATCH_CHECKLIST.map(
      (sec, si) =>
        `<h2>${sec.emoji} ${sec.title}</h2>` +
        sec.items
          .map((it, ii) => `<div class="check ${state.checks[`${si}:${ii}`] ? "done" : "todo"}">${it}</div>`)
          .join(""),
    ).join("");
    const custom = state.custom.length
      ? `<h2>My Tasks</h2>` +
        state.custom.map((t, i) => `<div class="check ${state.checks[`custom:${i}`] ? "done" : "todo"}">${t}</div>`).join("")
      : "";
    const html = `
      <h2>Player</h2>
      <div class="row"><span class="k">Name</span><span class="v">${displayName(profile)}</span></div>
      <div class="row"><span class="k">Age</span><span class="v">${profile.age || "-"}</span></div>
      <h2>Match</h2>
      <div class="row"><span class="k">Opponent</span><span class="v">${state.match.opponent || "-"}</span></div>
      <div class="row"><span class="k">Date / Time</span><span class="v">${[state.match.date, state.match.time].filter(Boolean).join(" · ") || "-"}</span></div>
      <div class="row"><span class="k">Location</span><span class="v">${state.match.location || "-"} (${state.match.home ? "Home" : "Away"})</span></div>
      <div class="row"><span class="k">Goal</span><span class="v">${state.goal || "-"}</span></div>
      <div class="row"><span class="k">Mood</span><span class="v">${state.mood || "-"}</span></div>
      ${sections}${custom}`;
    await exportPdf("Match Day Prep", html);
  }

  return (
    <ScreenWrapper showAppHeader>
      <ScreenHeader title="Match Day Prep" badge={`${checkedCount} / ${totalItems}`} badgeColor={c.green} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Player */}
        <View style={styles.playerCard}>
          <View style={styles.ballBadge}>
            <MaterialCommunityIcons name="soccer" size={20} color={c.green} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="condensedBold" size={15} uppercase>
              {displayName(profile)}
            </AppText>
            <AppText size={10} muted>
              {profile.age ? `Age ${profile.age}` : "Match day ready"}
            </AppText>
          </View>
        </View>

        {/* Match info */}
        <View style={styles.matchStrip}>
          <TextInput
            value={state.match.opponent}
            onChangeText={(t) => setMatch("opponent", t)}
            onBlur={persist}
            placeholder="vs. Opponent FC"
            placeholderTextColor={c.placeholder}
            style={styles.opponentInput}
          />
          <View style={styles.matchRow}>
            <TextInput value={state.match.date} onChangeText={(t) => setMatch("date", t)} onBlur={persist} placeholder="Date" placeholderTextColor={c.placeholder} style={styles.metaInput} />
            <TextInput value={state.match.time} onChangeText={(t) => setMatch("time", t)} onBlur={persist} placeholder="Time" placeholderTextColor={c.placeholder} style={styles.metaInput} />
          </View>
          <View style={styles.matchRow}>
            <TextInput value={state.match.location} onChangeText={(t) => setMatch("location", t)} onBlur={persist} placeholder="Location" placeholderTextColor={c.placeholder} style={[styles.metaInput, { flex: 2 }]} />
            <Pressable
              style={styles.homeToggle}
              onPress={() => {
                setMatch("home", !state.match.home);
                persist();
              }}
            >
              <AppText size={11} variant="semibold" color={c.green}>
                {state.match.home ? "Home" : "Away"}
              </AppText>
            </Pressable>
          </View>
        </View>

        {/* Progress */}
        <View style={{ paddingHorizontal: 12, paddingBottom: 6 }}>
          <View style={styles.progLbl}>
            <AppText size={10} muted>
              Preparation progress
            </AppText>
            <AppText size={10} variant="semibold" color={c.green}>
              {checkedCount} / {totalItems} complete
            </AppText>
          </View>
          <View style={styles.progBar}>
            <View style={[styles.progFill, { width: `${pct}%` }]} />
          </View>
        </View>

        {/* Checklist sections */}
        {MATCH_CHECKLIST.map((sec, si) => (
          <View key={sec.title}>
            <View style={styles.secHd}>
              <AppText variant="condensedBold" size={10} uppercase spacing={1.2} color={sec.color}>
                {sec.emoji} {sec.title}
              </AppText>
              <View style={styles.secLine} />
            </View>
            {sec.items.map((it, ii) => {
              const key = `${si}:${ii}`;
              const checked = !!state.checks[key];
              return (
                <Pressable
                  key={key}
                  style={styles.checkItem}
                  onPress={() => {
                    toggle(key);
                    setTimeout(persist, 0);
                  }}
                >
                  <View style={[styles.checkBox, checked && styles.checkBoxOn]}>
                    {checked ? <AppText size={11} color="#fff">✓</AppText> : null}
                  </View>
                  <AppText
                    size={12}
                    color={checked ? c.muted : c.white}
                    style={[{ flex: 1 }, checked && { textDecorationLine: "line-through" }]}
                  >
                    {it}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        ))}

        {/* Custom tasks */}
        <View style={styles.secHd}>
          <AppText variant="condensedBold" size={10} uppercase spacing={1.2} color={c.orange}>
            ✚ My Own Tasks
          </AppText>
          <View style={styles.secLine} />
        </View>
        {state.custom.map((t, i) => {
          const key = `custom:${i}`;
          const checked = !!state.checks[key];
          return (
            <View key={key} style={styles.checkItem}>
              <Pressable
                style={{ flexDirection: "row", alignItems: "center", gap: 8, flex: 1 }}
                onPress={() => {
                  toggle(key);
                  setTimeout(persist, 0);
                }}
              >
                <View style={[styles.checkBox, checked && styles.checkBoxOn]}>
                  {checked ? <AppText size={11} color="#fff">✓</AppText> : null}
                </View>
                <AppText size={12} color={checked ? c.muted : c.white} style={[{ flex: 1 }, checked && { textDecorationLine: "line-through" }]}>
                  {t}
                </AppText>
              </Pressable>
              <Pressable hitSlop={8} onPress={() => removeTask(i)}>
                <MaterialCommunityIcons name="trash-can-outline" size={16} color={c.muted} />
              </Pressable>
            </View>
          );
        })}
        <View style={styles.addRow}>
          <TextInput
            value={newTask}
            onChangeText={setNewTask}
            onSubmitEditing={addTask}
            placeholder="Add your own task…"
            placeholderTextColor={c.placeholder}
            returnKeyType="done"
            style={styles.addInput}
          />
          <Pressable style={styles.addBtn} onPress={addTask}>
            <MaterialCommunityIcons name="plus" size={18} color="#fff" />
          </Pressable>
        </View>

        {/* Goal */}
        <View style={styles.goalBox}>
          <AppText variant="semibold" size={9} uppercase spacing={1.2} color={c.orange} style={{ marginBottom: 4 }}>
            My Match Goal Today
          </AppText>
          <TextInput
            value={state.goal}
            onChangeText={(t) => update({ goal: t })}
            onBlur={persist}
            placeholder="What will I focus on? e.g. Win every first ball…"
            placeholderTextColor={c.placeholder}
            multiline
            style={styles.textarea}
          />
        </View>

        {/* Mood */}
        <AppText variant="condensedBold" size={10} uppercase spacing={2} muted style={{ paddingHorizontal: 12, paddingTop: 4, paddingBottom: 6 }}>
          How am I feeling?
        </AppText>
        <View style={styles.moodRow}>
          {MATCH_MOODS.map((m) => {
            const sel = state.mood === m.label;
            return (
              <Pressable
                key={m.label}
                style={[styles.moodBtn, sel && styles.moodSel]}
                onPress={() => {
                  update({ mood: m.label });
                  setTimeout(persist, 0);
                }}
              >
                <AppText size={16} style={{ marginBottom: 2 }}>
                  {m.emoji}
                </AppText>
                <AppText size={8} muted>
                  {m.label}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.actionBar}>
          <Button label="PDF" variant="ghost" icon="file-outline" onPress={exportPrep} flex />
          <Button label="Save" icon="content-save" onPress={persist} flex />
        </View>
        <View style={{ height: 8 }} />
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
      marginBottom: 8,
      padding: 12,
      borderRadius: radius.lg,
      backgroundColor: c.card,
      borderWidth: 0.5,
      borderColor: c.border,
    },
    ballBadge: { width: 36, height: 36, borderRadius: 18, backgroundColor: c.greenBgSoft, alignItems: "center", justifyContent: "center" },
    addRow: { flexDirection: "row", gap: 8, paddingHorizontal: 12, paddingTop: 6, paddingBottom: 4 },
    addInput: {
      flex: 1,
      backgroundColor: c.card,
      borderWidth: 0.5,
      borderColor: c.border,
      borderRadius: radius.sm,
      paddingHorizontal: 10,
      paddingVertical: 8,
      color: c.white,
      fontFamily: fonts.body,
      fontSize: 12,
    },
    addBtn: { width: 38, borderRadius: radius.sm, backgroundColor: c.orange, alignItems: "center", justifyContent: "center" },
    matchStrip: {
      backgroundColor: c.greenBgSoft,
      borderWidth: 0.5,
      borderColor: "rgba(30,125,62,0.3)",
      borderRadius: radius.md,
      marginHorizontal: 10,
      marginBottom: 8,
      padding: 10,
      gap: 7,
    },
    opponentInput: { fontFamily: fonts.condensedBlack, fontSize: 18, textTransform: "uppercase", color: c.white, paddingVertical: 0 },
    matchRow: { flexDirection: "row", gap: 7 },
    metaInput: {
      flex: 1,
      backgroundColor: c.inputBg,
      borderWidth: 0.5,
      borderColor: c.border,
      borderRadius: 7,
      paddingHorizontal: 9,
      paddingVertical: 7,
      color: c.white,
      fontFamily: fonts.body,
      fontSize: 11,
    },
    homeToggle: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: c.greenBgSoft,
      borderWidth: 0.5,
      borderColor: "rgba(77,186,111,0.3)",
      borderRadius: 7,
    },
    progLbl: { flexDirection: "row", justifyContent: "space-between", marginBottom: 3 },
    progBar: { height: 5, backgroundColor: c.card2, borderRadius: 3, overflow: "hidden" },
    progFill: { height: 5, borderRadius: 3, backgroundColor: c.green },
    secHd: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingTop: 8, paddingBottom: 4 },
    secLine: { flex: 1, height: 0.5, backgroundColor: c.border },
    checkItem: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 12, paddingVertical: 6 },
    checkBox: {
      width: 18,
      height: 18,
      borderRadius: 4,
      borderWidth: 0.5,
      borderColor: c.border,
      backgroundColor: c.card,
      alignItems: "center",
      justifyContent: "center",
    },
    checkBoxOn: { backgroundColor: c.green, borderColor: c.green },
    goalBox: {
      backgroundColor: c.orangeBgSoft,
      borderWidth: 0.5,
      borderColor: c.orangeBorder,
      borderRadius: radius.md,
      marginHorizontal: 10,
      marginTop: 6,
      marginBottom: 6,
      padding: 10,
    },
    textarea: { minHeight: 44, color: c.white, fontFamily: fonts.body, fontSize: 12, textAlignVertical: "top" },
    moodRow: { flexDirection: "row", gap: 6, paddingHorizontal: 10, paddingBottom: 6 },
    moodBtn: { flex: 1, backgroundColor: c.card, borderWidth: 0.5, borderColor: c.border, borderRadius: radius.sm, paddingVertical: 8, alignItems: "center" },
    moodSel: { borderColor: c.orange, backgroundColor: c.orangeBgSoft },
    actionBar: { flexDirection: "row", gap: 7, paddingHorizontal: 10, paddingTop: 8 },
  });
}
