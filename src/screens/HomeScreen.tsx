import React, { useMemo } from "react";
import { View, ScrollView, StyleSheet, Pressable } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { radius } from "../theme/spacing";
import { AppText } from "../components/ui/AppText";
import { SectionTitle } from "../components/ui/SectionTitle";
import { SoccerField } from "../components/ui/SoccerField";
import { IconTile, TileTone } from "../components/ui/IconTile";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { useApp, displayName } from "../context/AppProvider";
import { useLiveClock } from "../hooks/useLiveClock";
import { useLiveMembers } from "../hooks/useLiveMembers";

type ModuleDef = {
  title: string;
  desc: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  tone: TileTone;
  route: string;
  accent?: boolean;
};

const MODULES: ModuleDef[] = [
  { title: "Touch Counter", desc: "Track every action live", icon: "gesture-tap", tone: "gray", route: "Counter", accent: true },
  { title: "Player Registration", desc: "Edit your profile", icon: "account-edit", tone: "gray", route: "Register" },
  { title: "Player Stats", desc: "Lifetime stats", icon: "chart-bar", tone: "gray", route: "Stats" },
  { title: "Player Passport", desc: "Digital ID card", icon: "card-account-details-outline", tone: "gray", route: "Passport" },
  { title: "AIPlayerAgent", desc: "Ask anything, anytime", icon: "robot", tone: "gray", route: "Coach" },
  { title: "Note to Coach", desc: "Feedback & grades", icon: "message-text", tone: "gray", route: "NoteToCoach" },
  { title: "Reflection", desc: "Post-match review", icon: "brain", tone: "gray", route: "Reflection" },
  { title: "Evaluation", desc: "7 sections · 36 criteria", icon: "star", tone: "gray", route: "Evaluation" },
  { title: "Lineup", desc: "Set your formation", icon: "view-grid", tone: "gray", route: "Lineup" },
  { title: "Roster", desc: "Track & grade players", icon: "account-group", tone: "gray", route: "Roster" },
  { title: "30-Day Challenge", desc: "Daily drill + reflect", icon: "calendar-check", tone: "gray", route: "Challenge" },
  { title: "Match Day Prep", desc: "Pre-match ritual", icon: "checkbox-marked-outline", tone: "gray", route: "MatchPrep" },
];

export function HomeScreen() {
  const navigation = useNavigation<any>();
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const { profile, career, footerCounts } = useApp();
  const clock = useLiveClock();

  const total = footerCounts.left + footerCounts.right;
  const liveMembers = useLiveMembers(total);
  const leftPct = total ? Math.round((footerCounts.left / total) * 100) : 50;
  const rightPct = 100 - leftPct;
  const foot = profile.activeFooter;

  return (
    <ScreenWrapper showAppHeader>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.hero}>
          {/* Static soccer pitch markings, behind the content */}
          <SoccerField />
          <AppText size={11} color="rgba(255,255,255,0.6)">
            Welcome back, player
          </AppText>
          <AppText variant="condensedBlack" size={28} uppercase color="#fff" style={{ lineHeight: 28 }}>
            {displayName(profile)}
          </AppText>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <AppText size={10} color="rgba(255,255,255,0.85)">
              {clock}
            </AppText>
          </View>

          <View style={styles.statRow}>
            <HeroStat value={career.tch} label="Touches" />
            <HeroStat value={career.ses} label="Sessions" />
            <HeroStat value={career.gls} label="Goals" />
          </View>

          {/* Community foot tracker */}
          <View style={styles.tracker}>
            <View style={styles.trackerTitle}>
              <View style={styles.trackerLive} />
              <AppText variant="condensedBold" size={8} uppercase spacing={2} color="rgba(255,255,255,0.45)">
                Footballer Athletics Club — Live Registry
              </AppText>
            </View>
            <View style={styles.liveTotalRow}>
              <AppText variant="condensedBlack" size={26} color="#fff" style={{ lineHeight: 26 }}>
                {liveMembers.toLocaleString()}
              </AppText>
              <AppText size={9} uppercase spacing={1} color="rgba(255,255,255,0.55)" style={{ marginLeft: 6, marginBottom: 3 }}>
                players online now
              </AppText>
            </View>
            <View style={styles.trackerCols}>
              <View style={styles.trackerSide}>
                <AppText variant="condensedBlack" size={22} color={c.orange} style={{ lineHeight: 22 }}>
                  {footerCounts.left.toLocaleString()}
                </AppText>
                <AppText variant="condensedBold" size={8} uppercase spacing={1} color="rgba(232,77,26,0.7)">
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
            <View style={styles.pctRow}>
              <AppText size={8} variant="semibold" color="rgba(232,77,26,0.8)">
                {leftPct}% Left
              </AppText>
              <AppText size={8} variant="semibold" color="rgba(95,163,238,0.85)">
                {rightPct}% Right
              </AppText>
            </View>
            {foot ? (
              <AppText
                center
                size={8}
                variant="semibold"
                uppercase
                spacing={0.6}
                color={foot === "left" ? "rgba(232,77,26,0.85)" : "rgba(95,163,238,0.9)"}
                style={{ marginTop: 5 }}
              >
                ⚡ You are 1 of {(foot === "left" ? footerCounts.left : footerCounts.right).toLocaleString()}{" "}
                {foot === "left" ? "Left" : "Right"} Footers in the TOUCHES™ community
              </AppText>
            ) : null}
          </View>
        </View>

        {/* Quick stats — above Your tools */}
        <SectionTitle>Quick stats</SectionTitle>
        <View style={styles.quickGrid}>
          <QuickStat label="Goals Scored" value={career.gls} color={c.orange} />
          <QuickStat label="Hours Trained" value={career.hrs} color={c.blueLight} />
          <QuickStat label="Total Sessions" value={career.ses} color={c.green} />
          <QuickStat label="Total Touches" value={career.tch} color={c.amber} />
        </View>

        {/* Module grid — uniform tiles */}
        <SectionTitle>Your tools</SectionTitle>
        <View style={styles.grid}>
          {MODULES.map((m) => (
            <Pressable
              key={m.title}
              style={[styles.moduleCard, m.accent && styles.moduleAccent]}
              onPress={() => navigation.navigate(m.route)}
            >
              <IconTile icon={m.icon} tone={m.tone} />
              <View>
                <AppText variant="semibold" size={12}>
                  {m.title}
                </AppText>
                <AppText size={10} muted>
                  {m.desc}
                </AppText>
              </View>
            </Pressable>
          ))}
        </View>

        {/* FA brand strip */}
        <View style={styles.brandStrip}>
          <View style={styles.brandLogo}>
            <MaterialCommunityIcons name="shield-star-outline" size={18} color={c.muted} />
          </View>
          <View>
            <AppText variant="condensedBold" size={13} uppercase spacing={0.6}>
              Footballer Athletics
            </AppText>
            <AppText size={10} muted>
              Founded by Coach Clem Murdock · TOUCHES™ 2026
            </AppText>
          </View>
        </View>
        <View style={{ height: 12 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

function HeroStat({ value, label }: { value: number; label: string }) {
  return (
    <View style={heroStatStyle.box}>
      <AppText variant="condensedBold" size={24} color="#fff" style={{ lineHeight: 24 }}>
        {value}
      </AppText>
      <AppText size={9} uppercase spacing={0.7} color="rgba(255,255,255,0.58)">
        {label}
      </AppText>
    </View>
  );
}

const heroStatStyle = StyleSheet.create({
  box: { flex: 1, backgroundColor: "rgba(255,255,255,0.12)", borderRadius: radius.md, paddingVertical: 9, alignItems: "center" },
});

function QuickStat({ label, value, color }: { label: string; value: number; color: string }) {
  const { c } = useTheme();
  return (
    <View style={[quickStyle.card, { backgroundColor: c.card, borderColor: c.border }]}>
      <AppText size={9} muted uppercase spacing={0.8}>
        {label}
      </AppText>
      <AppText variant="condensedBlack" size={30} color={color} style={{ lineHeight: 32 }}>
        {value}
      </AppText>
    </View>
  );
}

const quickStyle = StyleSheet.create({
  card: { width: "48.3%", borderWidth: 0.5, borderRadius: radius.md, padding: 12 },
});

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    hero: { backgroundColor: c.pitchDark, paddingHorizontal: 16, paddingTop: 18, paddingBottom: 22, overflow: "hidden" },
    liveBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
      alignSelf: "flex-start",
      backgroundColor: "rgba(255,255,255,0.12)",
      borderWidth: 0.5,
      borderColor: "rgba(255,255,255,0.18)",
      paddingHorizontal: 9,
      paddingVertical: 3,
      borderRadius: 20,
      marginTop: 7,
    },
    liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#f44" },
    statRow: { flexDirection: "row", gap: 7, marginTop: 14 },
    tracker: { backgroundColor: "rgba(0,0,0,0.35)", borderRadius: radius.md, marginTop: 12, padding: 10 },
    trackerTitle: { flexDirection: "row", alignItems: "center", gap: 5, marginBottom: 6 },
    trackerLive: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: c.green },
    liveTotalRow: { flexDirection: "row", alignItems: "flex-end", marginBottom: 8 },
    trackerCols: { flexDirection: "row", alignItems: "center" },
    trackerSide: { flex: 1, gap: 2 },
    trackerDiv: { width: 1, height: 36, backgroundColor: "rgba(255,255,255,0.15)" },
    bar: { flexDirection: "row", marginTop: 8, height: 4, borderRadius: 2, overflow: "hidden", backgroundColor: "rgba(255,255,255,0.08)" },
    barL: { backgroundColor: c.orange },
    barR: { backgroundColor: c.blueLight },
    pctRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 3 },
    grid: { flexDirection: "row", flexWrap: "wrap", gap: 7, paddingHorizontal: 10 },
    moduleCard: {
      width: "48.3%",
      backgroundColor: c.card,
      borderWidth: 0.5,
      borderColor: c.border,
      borderRadius: radius.lg,
      padding: 13,
      gap: 7,
    },
    moduleAccent: { borderColor: c.orangeBorder },
    quickGrid: { flexDirection: "row", flexWrap: "wrap", gap: 7, paddingHorizontal: 10 },
    brandStrip: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      marginHorizontal: 10,
      marginTop: 12,
      padding: 12,
      borderRadius: radius.lg,
      borderWidth: 0.5,
      borderColor: c.border,
      backgroundColor: c.card,
    },
    brandLogo: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: c.overlay,
      borderWidth: 0.5,
      borderColor: c.borderStrong,
      alignItems: "center",
      justifyContent: "center",
    },
  });
}
