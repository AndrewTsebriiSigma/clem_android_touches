import React, { useMemo, useState } from "react";
import { View, ScrollView, StyleSheet, Pressable } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { radius } from "../theme/spacing";
import { AppText } from "../components/ui/AppText";
import { Button } from "../components/ui/Button";
import { SoccerField } from "../components/ui/SoccerField";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { ScreenHeader } from "../components/layout/ScreenHeader";
import { TOUCH_ACTIONS } from "../lib/constants";
import { useApp } from "../context/AppProvider";
import { getSessions, saveSessions } from "../storage";
import { exportPdf } from "../services/pdfService";
import type { TouchSession } from "../types";

type Mode = "pos" | "neg";

export function TouchCounterScreen() {
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const { profile, career, saveCareer } = useApp();
  const [counts, setCounts] = useState<number[]>(() => TOUCH_ACTIONS.map(() => 0));
  const [positive, setPositive] = useState(0);
  const [negative, setNegative] = useState(0);
  const [mode, setMode] = useState<Mode>("pos");
  const total = positive + negative;

  function tap(i: number) {
    setCounts((cc) => cc.map((v, idx) => (idx === i ? v + 1 : v)));
    if (mode === "pos") setPositive((p) => p + 1);
    else setNegative((n) => n + 1);
  }

  function reset() {
    setCounts(TOUCH_ACTIONS.map(() => 0));
    setPositive(0);
    setNegative(0);
    setMode("pos");
  }

  async function saveSession() {
    if (total === 0) return;
    const session: TouchSession = {
      id: String(Date.now()),
      date: new Date().toISOString(),
      foot: profile.activeFooter,
      positive,
      negative,
      total,
      actions: TOUCH_ACTIONS.map((a, i) => ({ name: a.name, count: counts[i] })).filter((a) => a.count > 0),
    };
    const sessions = await getSessions();
    await saveSessions([session, ...sessions].slice(0, 200));
    await saveCareer({ ...career, tch: career.tch + total, ses: career.ses + 1 });
    // Saving banks the session into lifetime totals, then clears the live counter
    // so the next session starts from zero (see note below the action grid).
    reset();
  }

  async function sharePdf() {
    const rows = TOUCH_ACTIONS.map((a, i) => `<div class="row"><span class="k">${a.name}</span><span class="v">${counts[i]}</span></div>`).join("");
    const html = `
      <div class="grid">
        <div class="card accent"><div class="label">Total Touches</div><div class="value">${total}</div></div>
        <div class="card accent"><div class="label">Positive</div><div class="value">${positive}</div></div>
      </div>
      <h2>Actions</h2>${rows}`;
    await exportPdf("Touch Counter Session", html);
  }

  return (
    <ScreenWrapper showAppHeader>
      <ScreenHeader title="Touch Counter" badge="Live" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.ringWrap}>
          {/* Soccer field with the touch counter as its centre circle */}
          <View style={styles.field}>
            <SoccerField fill={c.pitchDark} stroke="rgba(255,255,255,0.25)" strokeWidth={1.6} />
            <View style={styles.ring}>
              <AppText variant="condensedBlack" size={38} color="#fff" style={{ lineHeight: 38 }}>
                {total}
              </AppText>
              <AppText size={9} color="rgba(255,255,255,0.7)" uppercase spacing={1}>
                Total Touches
              </AppText>
            </View>
          </View>
          <View style={styles.pnRow}>
            <View style={[styles.pnCard, styles.pnPos]}>
              <View>
                <AppText size={9} muted uppercase spacing={0.8}>
                  Positive
                </AppText>
                <AppText variant="condensedBold" size={23} color={c.green}>
                  {positive}
                </AppText>
              </View>
              <MaterialCommunityIcons name="thumb-up" size={17} color={c.green} />
            </View>
            <View style={[styles.pnCard, styles.pnNeg]}>
              <View>
                <AppText size={9} muted uppercase spacing={0.8}>
                  Negative
                </AppText>
                <AppText variant="condensedBold" size={23} color={c.red}>
                  {negative}
                </AppText>
              </View>
              <MaterialCommunityIcons name="thumb-down" size={17} color={c.red} />
            </View>
          </View>
        </View>

        <View style={styles.toggleRow}>
          <Pressable style={[styles.toggle, mode === "pos" && styles.togglePos]} onPress={() => setMode("pos")}>
            <MaterialCommunityIcons name="thumb-up" size={14} color={mode === "pos" ? c.green : c.muted} />
            <AppText variant="semibold" size={12} color={mode === "pos" ? c.green : c.muted}>
              Positive
            </AppText>
          </Pressable>
          <Pressable style={[styles.toggle, mode === "neg" && styles.toggleNeg]} onPress={() => setMode("neg")}>
            <MaterialCommunityIcons name="thumb-down" size={14} color={mode === "neg" ? c.red : c.muted} />
            <AppText variant="semibold" size={12} color={mode === "neg" ? c.red : c.muted}>
              Negative
            </AppText>
          </Pressable>
        </View>

        <View style={styles.actionGrid}>
          {TOUCH_ACTIONS.map((a, i) => (
            <Pressable key={a.name} style={[styles.actionBtn, counts[i] > 0 && styles.actionActive]} onPress={() => tap(i)}>
              <MaterialCommunityIcons name={a.icon as any} size={18} color={counts[i] > 0 ? c.orange : c.white} />
              <AppText variant="condensedBold" size={21} color={counts[i] > 0 ? c.orange : c.white}>
                {counts[i]}
              </AppText>
              <AppText size={9} muted uppercase spacing={0.5}>
                {a.name}
              </AppText>
            </Pressable>
          ))}
        </View>

        <View style={styles.actionBar}>
          <Button label="Reset" variant="ghost" icon="refresh" onPress={reset} flex />
          <Button label="Save Session" icon="content-save" onPress={saveSession} flex />
        </View>
        <View style={{ paddingHorizontal: 10, paddingBottom: 8 }}>
          <Button label="Share / PDF" variant="soft" icon="share-variant" onPress={sharePdf} />
        </View>
        <AppText center size={9} muted style={{ paddingBottom: 8 }}>
          Lifetime total only grows when you save a session
        </AppText>
      </ScrollView>
    </ScreenWrapper>
  );
}

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    ringWrap: { alignItems: "center", paddingHorizontal: 12, paddingTop: 8, paddingBottom: 10 },
    field: {
      width: "100%",
      height: 168,
      borderRadius: radius.lg,
      overflow: "hidden",
      alignItems: "center",
      justifyContent: "center",
    },
    ring: {
      width: 112,
      height: 112,
      borderRadius: 56,
      borderWidth: 3,
      borderColor: "#fff",
      backgroundColor: "rgba(0,0,0,0.18)",
      alignItems: "center",
      justifyContent: "center",
    },
    pnRow: { flexDirection: "row", gap: 7, width: "100%", marginTop: 9 },
    pnCard: {
      flex: 1,
      borderRadius: radius.sm,
      paddingVertical: 7,
      paddingHorizontal: 9,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderWidth: 0.5,
    },
    pnPos: { backgroundColor: c.greenBgSoft, borderColor: "rgba(77,186,111,0.28)" },
    pnNeg: { backgroundColor: c.redBg, borderColor: "rgba(226,75,74,0.28)" },
    toggleRow: { flexDirection: "row", gap: 7, paddingHorizontal: 10, paddingBottom: 7 },
    toggle: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 5,
      paddingVertical: 9,
      borderRadius: radius.sm,
      borderWidth: 0.5,
      borderColor: c.border,
      backgroundColor: c.card,
    },
    togglePos: { backgroundColor: c.greenBgSoft, borderColor: "rgba(77,186,111,0.38)" },
    toggleNeg: { backgroundColor: c.redBg, borderColor: "rgba(226,75,74,0.38)" },
    actionGrid: { flexDirection: "row", flexWrap: "wrap", gap: 6, paddingHorizontal: 10, paddingBottom: 7 },
    actionBtn: {
      width: "31.8%",
      backgroundColor: c.card,
      borderWidth: 0.5,
      borderColor: c.border,
      borderRadius: radius.md,
      paddingVertical: 11,
      alignItems: "center",
      gap: 3,
    },
    actionActive: { borderColor: c.orange, backgroundColor: c.orangeBgSoft },
    actionBar: { flexDirection: "row", gap: 7, paddingHorizontal: 10, paddingTop: 5, paddingBottom: 7 },
  });
}
