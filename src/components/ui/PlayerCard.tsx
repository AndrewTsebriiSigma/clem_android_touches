import React, { useMemo } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../../theme/ThemeProvider";
import type { AppColors } from "../../theme/colors";
import { radius } from "../../theme/spacing";
import { AppText } from "./AppText";
import { useApp, displayName } from "../../context/AppProvider";
import type { Foot } from "../../types";

/**
 * The player identity card used on the Home hero, reused on Reflection,
 * Evaluation and Stats so the player always sees the same name + key totals.
 *  - showFooters: left/right footer registry
 *  - showMeta: age · position · today's date line under the name
 *  - footControl: interactive Left/Right footer selector (saves to profile)
 */
export function PlayerCard({
  showFooters = false,
  showMeta = false,
  footControl = false,
}: {
  showFooters?: boolean;
  showMeta?: boolean;
  footControl?: boolean;
}) {
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const { profile, career, footerCounts, saveProfile } = useApp();

  const total = footerCounts.left + footerCounts.right;
  const leftPct = total ? Math.round((footerCounts.left / total) * 100) : 50;
  const rightPct = 100 - leftPct;

  const today = new Date().toLocaleDateString("en-CA", { month: "short", day: "numeric", year: "numeric" });
  const metaBits = [profile.age ? `Age ${profile.age}` : null, profile.position || null, today].filter(Boolean);

  return (
    <View style={styles.hero}>
      <AppText size={10} uppercase spacing={2} color="rgba(255,255,255,0.55)">
        Player
      </AppText>
      <AppText variant="condensedBlack" size={26} uppercase color="#fff" style={{ lineHeight: 27, marginTop: 2 }}>
        {displayName(profile)}
      </AppText>
      {showMeta ? (
        <AppText size={10} color="rgba(255,255,255,0.7)" style={{ marginTop: 3 }}>
          {metaBits.join("  ·  ")}
        </AppText>
      ) : null}

      <View style={styles.statRow}>
        <Stat value={career.tch} label="Touches" />
        <Stat value={career.ses} label="Sessions" />
        <Stat value={career.gls} label="Goals" />
      </View>

      {footControl ? (
        <View style={styles.footRow}>
          {(["left", "right"] as Foot[]).map((f) => {
            const active = profile.activeFooter === f;
            return (
              <Pressable
                key={f}
                style={[styles.footBtn, active && styles.footBtnActive]}
                onPress={() => saveProfile({ ...profile, activeFooter: f })}
              >
                <MaterialCommunityIcons
                  name="shoe-cleat"
                  size={16}
                  color="#fff"
                  style={[{ opacity: active ? 1 : 0.6 }, f === "left" ? { transform: [{ scaleX: -1 }] } : null]}
                />
                <AppText variant="condensedBold" size={11} uppercase color="#fff" style={{ opacity: active ? 1 : 0.6 }}>
                  {f === "left" ? "Left Footer" : "Right Footer"}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      ) : null}

      {showFooters ? (
        <View style={styles.tracker}>
          <View style={styles.trackerCols}>
            <View style={styles.trackerSide}>
              <AppText variant="condensedBlack" size={22} color={c.orange} style={{ lineHeight: 22 }}>
                {footerCounts.left.toLocaleString()}
              </AppText>
              <AppText variant="condensedBold" size={8} uppercase spacing={1} color="rgba(232,77,26,0.75)">
                Left Footers
              </AppText>
            </View>
            <View style={styles.trackerDiv} />
            <View style={[styles.trackerSide, { alignItems: "flex-end" }]}>
              <AppText variant="condensedBlack" size={22} color={c.blueLight} style={{ lineHeight: 22 }}>
                {footerCounts.right.toLocaleString()}
              </AppText>
              <AppText variant="condensedBold" size={8} uppercase spacing={1} color="rgba(95,163,238,0.85)">
                Right Footers
              </AppText>
            </View>
          </View>
          <View style={styles.bar}>
            <View style={[styles.barL, { width: `${leftPct}%` }]} />
            <View style={[styles.barR, { width: `${rightPct}%` }]} />
          </View>
        </View>
      ) : null}
    </View>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <View style={statStyle.box}>
      <AppText variant="condensedBold" size={24} color="#fff" style={{ lineHeight: 24 }}>
        {value}
      </AppText>
      <AppText size={9} uppercase spacing={0.7} color="rgba(255,255,255,0.58)">
        {label}
      </AppText>
    </View>
  );
}

const statStyle = StyleSheet.create({
  box: { flex: 1, backgroundColor: "rgba(255,255,255,0.12)", borderRadius: radius.md, paddingVertical: 9, alignItems: "center" },
});

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    hero: {
      backgroundColor: c.pitchDark,
      borderRadius: radius.lg,
      marginHorizontal: 10,
      marginTop: 10,
      marginBottom: 10,
      paddingHorizontal: 14,
      paddingVertical: 14,
    },
    statRow: { flexDirection: "row", gap: 7, marginTop: 12 },
    footRow: { flexDirection: "row", gap: 8, marginTop: 10 },
    footBtn: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 7,
      paddingVertical: 10,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.25)",
      backgroundColor: "rgba(255,255,255,0.08)",
    },
    footBtnActive: { borderColor: "#fff", backgroundColor: "rgba(255,255,255,0.22)" },
    tracker: { backgroundColor: "rgba(0,0,0,0.35)", borderRadius: radius.md, marginTop: 12, padding: 10 },
    trackerCols: { flexDirection: "row", alignItems: "center" },
    trackerSide: { flex: 1, gap: 2 },
    trackerDiv: { width: 1, height: 36, backgroundColor: "rgba(255,255,255,0.15)" },
    bar: { flexDirection: "row", marginTop: 8, height: 4, borderRadius: 2, overflow: "hidden", backgroundColor: "rgba(255,255,255,0.08)" },
    barL: { backgroundColor: c.orange },
    barR: { backgroundColor: c.blueLight },
  });
}
