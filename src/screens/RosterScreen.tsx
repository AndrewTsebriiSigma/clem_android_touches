import React, { useCallback, useMemo, useState } from "react";
import { View, ScrollView, StyleSheet, Pressable, TextInput } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { radius } from "../theme/spacing";
import { fonts } from "../theme/typography";
import { AppText } from "../components/ui/AppText";
import { Button } from "../components/ui/Button";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { ScreenHeader } from "../components/layout/ScreenHeader";
import { EVAL_GRADES, LINEUP_433 } from "../lib/constants";
import { getRoster, saveRosterSynced, ensureRosterSlots } from "../storage";
import { exportPdf } from "../services/pdfService";
import type { RosterPlayer } from "../types";

const SLOT_LABEL: Record<string, string> = Object.fromEntries(LINEUP_433.map((s) => [s.id, s.label]));

export function RosterScreen() {
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const [players, setPlayers] = useState<RosterPlayer[]>([]);

  // On focus, make sure every lineup position exists as a roster card and pick up
  // any names that were entered on the Lineup page.
  useFocusEffect(
    useCallback(() => {
      getRoster().then((raw) => {
        const seeded = ensureRosterSlots(raw);
        setPlayers(seeded);
        saveRosterSynced(seeded);
      });
    }, []),
  );

  function persist(next: RosterPlayer[]) {
    setPlayers(next);
    saveRosterSynced(next);
  }
  function update(id: string, patch: Partial<RosterPlayer>) {
    setPlayers((p) => p.map((pl) => (pl.id === id ? { ...pl, ...patch } : pl)));
  }
  function addPlayer() {
    persist([...players, { id: String(Date.now()), name: "", grade: 0, notes: "" }]);
  }
  function removePlayer(id: string) {
    persist(players.filter((p) => p.id !== id));
  }

  async function share() {
    const rows = players
      .map((p) => {
        const meta = EVAL_GRADES.find((g) => g.value === p.grade);
        return `<div class="row"><span class="k">${p.name || "Unnamed"}</span><span class="v">${meta ? meta.full : "—"}${p.notes ? " · " + p.notes : ""}</span></div>`;
      })
      .join("");
    await exportPdf("Team Roster", `<h2>Players (${players.length})</h2>${rows || "<p class='muted'>No players yet</p>"}`);
  }

  return (
    <ScreenWrapper showAppHeader>
      <ScreenHeader title="Team Roster" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <AppText size={10} muted style={{ paddingHorizontal: 12, paddingBottom: 8 }}>
          Track and grade your players. Each position is shared with the Lineup — names sync both ways.
        </AppText>

        {players.map((p) => (
          <View key={p.id} style={styles.card}>
            <View style={styles.topRow}>
              {p.slot ? (
                <View style={styles.posTag}>
                  <AppText variant="semibold" size={10} color={c.orange}>
                    {SLOT_LABEL[p.slot] || "—"}
                  </AppText>
                </View>
              ) : null}
              <TextInput
                value={p.name}
                onChangeText={(t) => update(p.id, { name: t })}
                onBlur={() => saveRosterSynced(players)}
                placeholder={p.slot ? `${SLOT_LABEL[p.slot]} player name` : "Player name"}
                placeholderTextColor={c.placeholder}
                style={styles.nameInput}
              />
              {p.slot ? null : (
                <Pressable onPress={() => removePlayer(p.id)} hitSlop={8} style={styles.delete}>
                  <MaterialCommunityIcons name="trash-can-outline" size={16} color={c.muted} />
                </Pressable>
              )}
            </View>
            <View style={styles.grades}>
              {EVAL_GRADES.map((g) => {
                const active = p.grade === g.value;
                return (
                  <Pressable
                    key={g.value}
                    style={[styles.gradeBtn, active && { backgroundColor: g.color + "33", borderColor: g.color }]}
                    onPress={() => {
                      const next = players.map((pl) => (pl.id === p.id ? { ...pl, grade: g.value } : pl));
                      persist(next);
                    }}
                  >
                    <AppText variant="semibold" size={9} color={active ? g.color : c.muted}>
                      {g.label}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
            <TextInput
              value={p.notes}
              onChangeText={(t) => update(p.id, { notes: t })}
              onBlur={() => saveRosterSynced(players)}
              placeholder="Notes…"
              placeholderTextColor={c.placeholder}
              style={styles.notes}
            />
          </View>
        ))}

        <View style={{ paddingHorizontal: 10, paddingTop: 4 }}>
          <Button label="Add Bench Player" variant="soft" icon="account-plus-outline" onPress={addPlayer} />
        </View>

        <View style={styles.actionBar}>
          <Button label="Reset" variant="ghost" icon="refresh" onPress={() => persist(ensureRosterSlots([]))} flex />
          <Button label="Share Results" icon="share-variant" onPress={share} flex />
        </View>
        <View style={{ height: 8 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    card: {
      backgroundColor: c.card,
      borderWidth: 0.5,
      borderColor: c.border,
      borderRadius: radius.md,
      marginHorizontal: 10,
      marginBottom: 7,
      padding: 11,
      gap: 8,
    },
    topRow: { flexDirection: "row", alignItems: "center", gap: 8 },
    posTag: { width: 40, paddingVertical: 5, borderRadius: 6, backgroundColor: c.orangeBg, alignItems: "center" },
    nameInput: { flex: 1, color: c.white, fontFamily: fonts.bodySemiBold, fontSize: 13, paddingVertical: 2 },
    delete: { padding: 4 },
    grades: { flexDirection: "row", gap: 5 },
    gradeBtn: {
      width: 30,
      height: 26,
      borderRadius: 8,
      borderWidth: 0.5,
      borderColor: c.border,
      backgroundColor: c.card2,
      alignItems: "center",
      justifyContent: "center",
    },
    notes: {
      backgroundColor: c.inputBg,
      borderWidth: 0.5,
      borderColor: c.border,
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 7,
      color: c.white,
      fontFamily: fonts.body,
      fontSize: 11,
    },
    actionBar: { flexDirection: "row", gap: 7, paddingHorizontal: 10, paddingTop: 8 },
  });
}
