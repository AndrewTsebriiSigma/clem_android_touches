import React, { useCallback, useMemo, useState } from "react";
import { View, ScrollView, StyleSheet, TextInput, Pressable } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import Svg, { Rect, Line, Circle } from "react-native-svg";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { radius } from "../theme/spacing";
import { fonts } from "../theme/typography";
import { AppText } from "../components/ui/AppText";
import { Button } from "../components/ui/Button";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { ScreenHeader } from "../components/layout/ScreenHeader";
import { formationSlots, FORMATION_NAMES } from "../lib/constants";
import { getLineup, saveLineup, emptyLineup, getRoster, lineupPlayersFromRoster, setStarterName, ensureRosterSlots, saveRosterSynced } from "../storage";
import { exportPdf } from "../services/pdfService";
import type { LineupState } from "../types";

const PITCH_H = 250;

export function LineupScreen() {
  const { c } = useTheme();
  const navigation = useNavigation<any>();
  const styles = useMemo(() => makeStyles(c), [c]);
  const [state, setState] = useState<LineupState>(emptyLineup);
  const slots = useMemo(() => formationSlots(state.formation), [state.formation]);

  // On focus, pull team/date/formation from the lineup and the player names from
  // the shared roster so edits made on the Roster page show up here.
  useFocusEffect(
    useCallback(() => {
      Promise.all([getLineup(), getRoster()]).then(([lineup, roster]) => {
        setState({ ...lineup, players: lineupPlayersFromRoster(roster) });
      });
    }, []),
  );

  function setName(id: string, name: string) {
    setState((s) => ({ ...s, players: { ...s.players, [id]: name } }));
  }
  function commitName(id: string, name: string) {
    // Write to both the roster and the lineup so the two pages stay in sync.
    setStarterName(id, name);
  }
  function setFormation(formation: string) {
    setState((s) => {
      const next = { ...s, formation };
      saveLineup(next);
      return next;
    });
  }
  async function resetLineup() {
    setState(emptyLineup);
    await saveLineup(emptyLineup);
    // Clearing the lineup also clears the shared starter names on the roster
    // (grades and notes are kept).
    const roster = ensureRosterSlots(await getRoster()).map((p) => (p.slot ? { ...p, name: "" } : p));
    await saveRosterSynced(roster);
  }

  async function savePdf() {
    await saveLineup(state);
    const rows = slots
      .map((slot) => `<div class="row"><span class="k">${slot.label}</span><span class="v">${state.players[slot.id] || "—"}</span></div>`)
      .join("");
    const html = `
      <div class="row"><span class="k">Team</span><span class="v">${state.teamName || "-"}</span></div>
      <div class="row"><span class="k">Date</span><span class="v">${state.date || "-"}</span></div>
      <div class="row"><span class="k">Formation</span><span class="v">${state.formation}</span></div>
      <h2>Starting XI</h2>${rows}`;
    await exportPdf("Starting Lineup", html);
  }

  return (
    <ScreenWrapper showAppHeader>
      <ScreenHeader title="Starting Lineup" badge={state.formation} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Team / date — above the pitch */}
        <View style={styles.metaRow}>
          <View style={{ flex: 1 }}>
            <AppText size={9} muted uppercase spacing={1} style={{ marginBottom: 3 }}>
              Team
            </AppText>
            <TextInput
              value={state.teamName}
              onChangeText={(t) => setState((s) => ({ ...s, teamName: t }))}
              onBlur={() => saveLineup(state)}
              placeholder="Team name"
              placeholderTextColor={c.placeholder}
              style={styles.metaInput}
            />
          </View>
          <View style={{ flex: 1 }}>
            <AppText size={9} muted uppercase spacing={1} style={{ marginBottom: 3 }}>
              Date
            </AppText>
            <TextInput
              value={state.date}
              onChangeText={(t) => setState((s) => ({ ...s, date: t }))}
              onBlur={() => saveLineup(state)}
              placeholder="e.g. May 2026"
              placeholderTextColor={c.placeholder}
              style={styles.metaInput}
            />
          </View>
        </View>

        {/* Formation selector */}
        <View style={styles.formationRow}>
          {FORMATION_NAMES.map((f) => {
            const active = state.formation === f;
            return (
              <Pressable key={f} style={[styles.formChip, active && styles.formChipActive]} onPress={() => setFormation(f)}>
                <AppText variant="condensedBold" size={12} uppercase color={active ? "#fff" : c.muted}>
                  {f}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        {/* Pitch */}
        <View style={styles.pitchWrap}>
          <Svg width="100%" height={PITCH_H} viewBox="0 0 360 250">
            <Rect width="360" height="250" fill={c.pitch} />
            <Rect x="20" y="14" width="320" height="222" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
            <Line x1="20" y1="125" x2="340" y2="125" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <Circle cx="180" cy="125" r="28" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <Rect x="112" y="14" width="136" height="48" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <Rect x="112" y="188" width="136" height="48" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          </Svg>
          {slots.map((slot) => (
            <View key={slot.id} style={[styles.marker, { left: `${slot.x}%`, top: slot.y * (PITCH_H / 100) - 16 }]}>
              <View style={styles.markerDot}>
                <AppText size={8} color="#fff" variant="semibold">
                  {slot.label}
                </AppText>
              </View>
              <AppText size={8} color="#fff" numberOfLines={1} style={styles.markerName}>
                {state.players[slot.id] || ""}
              </AppText>
            </View>
          ))}
        </View>

        <View style={styles.startersHead}>
          <AppText variant="condensedBold" size={10} uppercase spacing={2} muted>
            Name your starters
          </AppText>
          <Pressable onPress={() => navigation.navigate("Roster")} hitSlop={6} style={styles.rosterLink}>
            <MaterialCommunityIcons name="account-group" size={13} color={c.orange} />
            <AppText size={10} variant="semibold" color={c.orange}>
              Open roster
            </AppText>
          </Pressable>
        </View>
        <AppText size={10} muted style={{ paddingHorizontal: 12, paddingBottom: 6 }}>
          Names here are shared with the Roster page and update both ways.
        </AppText>

        {slots.map((slot) => (
          <View key={slot.id} style={styles.nameRow}>
            <View style={styles.posTag}>
              <AppText variant="semibold" size={10} color={c.orange}>
                {slot.label}
              </AppText>
            </View>
            <TextInput
              value={state.players[slot.id] || ""}
              onChangeText={(t) => setName(slot.id, t)}
              onBlur={() => commitName(slot.id, state.players[slot.id] || "")}
              placeholder="Player name"
              placeholderTextColor={c.placeholder}
              style={styles.nameInput}
            />
          </View>
        ))}

        <View style={styles.actionBar}>
          <Button label="Reset" variant="ghost" icon="refresh" onPress={resetLineup} flex />
          <Button label="Save PDF" icon="file-download-outline" onPress={savePdf} flex />
        </View>
        <View style={{ height: 8 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    pitchWrap: { marginHorizontal: 10, marginTop: 8, marginBottom: 10, borderRadius: radius.lg, overflow: "hidden" },
    formationRow: { flexDirection: "row", gap: 6, paddingHorizontal: 10, paddingTop: 8 },
    formChip: {
      flex: 1,
      alignItems: "center",
      paddingVertical: 8,
      borderRadius: radius.sm,
      borderWidth: 0.5,
      borderColor: c.border,
      backgroundColor: c.card,
    },
    formChipActive: { backgroundColor: c.orange, borderColor: c.orange },
    marker: { position: "absolute", alignItems: "center", width: 56, marginLeft: -28 },
    markerDot: {
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: "rgba(232,76,30,0.95)",
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.5)",
      alignItems: "center",
      justifyContent: "center",
    },
    markerName: { maxWidth: 56, textAlign: "center", marginTop: 1 },
    metaRow: { flexDirection: "row", gap: 7, paddingHorizontal: 10, paddingTop: 10 },
    metaInput: {
      backgroundColor: c.inputBg,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: radius.sm,
      paddingHorizontal: 10,
      paddingVertical: 8,
      color: c.white,
      fontFamily: fonts.body,
      fontSize: 12,
    },
    startersHead: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 12,
      paddingTop: 10,
      paddingBottom: 4,
    },
    rosterLink: { flexDirection: "row", alignItems: "center", gap: 4 },
    nameRow: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 12, paddingVertical: 4 },
    posTag: { width: 38, paddingVertical: 6, borderRadius: 6, backgroundColor: c.orangeBg, alignItems: "center" },
    nameInput: {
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
    actionBar: { flexDirection: "row", gap: 7, paddingHorizontal: 10, paddingTop: 10 },
  });
}
