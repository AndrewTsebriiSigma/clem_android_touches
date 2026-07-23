import React, { useMemo, useState } from "react";
import { View, ScrollView, StyleSheet, Pressable } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { radius } from "../theme/spacing";
import { AppText } from "../components/ui/AppText";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Wordmark } from "../components/ui/Wordmark";
import { useApp } from "../context/AppProvider";
import { COUNTRIES, POSITIONS_LIST } from "../lib/constants";
import { emptyProfile } from "../storage";
import type { Foot } from "../types";

export function SplashScreen() {
  const insets = useSafeAreaInsets();
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const { profile, saveProfile } = useApp();
  const [foot, setFoot] = useState<Foot>("");
  const [first, setFirst] = useState("");
  const [age, setAge] = useState("");
  const [club, setClub] = useState("");
  const [position, setPosition] = useState("");
  const [country, setCountry] = useState("");

  async function enter() {
    if (!foot) return;
    await saveProfile({
      ...emptyProfile,
      ...profile,
      activeFooter: foot,
      fullName: first.trim() || "Player",
      age: age.trim(),
      club: club.trim(),
      position,
      country,
    });
  }

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.bgGlow} pointerEvents="none" />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.logoBadge}>
          <MaterialCommunityIcons name="shield-star" size={26} color={c.orange} />
        </View>
        <AppText variant="condensedBold" size={9} uppercase spacing={2.6} muted style={{ marginBottom: 14 }}>
          Footballer Athletics
        </AppText>
        <Wordmark size={34} />
        <AppText variant="condensedBold" size={10} uppercase spacing={2.2} muted style={{ marginTop: 6, marginBottom: 18 }}>
          Track · Reflect · Evolve
        </AppText>

        <AppText variant="condensedBlack" size={24} center uppercase style={{ lineHeight: 26 }}>
          Are you a{" "}
          <AppText variant="condensedBlack" size={24} color={c.orange}>
            Left
          </AppText>{" "}
          or{" "}
          <AppText variant="condensedBlack" size={24} color={c.blue}>
            Right
          </AppText>{" "}
          Footer?
        </AppText>
        <AppText size={11} muted center style={{ marginVertical: 12, lineHeight: 18 }}>
          Every elite player knows their dominant foot.{"\n"}This is where your journey begins.
        </AppText>

        <View style={styles.footCards}>
          <FootCard tone="left" label="Left Footer" sub={"The creative side.\nLegends born here."} selected={foot === "left"} onPress={() => setFoot("left")} />
          <FootCard tone="right" label="Right Footer" sub={"Power & precision.\nOwn the pitch."} selected={foot === "right"} onPress={() => setFoot("right")} />
        </View>

        <View style={styles.divider}>
          <View style={styles.line} />
          <AppText variant="condensedBold" size={10} spacing={2.2} muted>
            PLAYER REGISTRATION
          </AppText>
          <View style={styles.line} />
        </View>

        <View style={{ gap: 8, width: "100%" }}>
          <View style={styles.row}>
            <Input label="First Name" placeholder="Your name" value={first} onChangeText={setFirst} />
            <Input label="Age" placeholder="Age" value={age} onChangeText={setAge} keyboardType="number-pad" />
          </View>
          <View style={styles.row}>
            <Input label="Club / Team" placeholder="Club name" value={club} onChangeText={setClub} />
            <PickerField label="Position" value={position} placeholder="Position" options={POSITIONS_LIST} onSelect={setPosition} />
          </View>
          <PickerField label="Country" value={country} placeholder="Select country" options={COUNTRIES} onSelect={setCountry} />
          <Button
            label={foot ? `Enter as ${foot === "left" ? "Left" : "Right"} Footer →` : "Choose Your Foot First ↑"}
            onPress={enter}
            disabled={!foot}
            style={{ marginTop: 4 }}
          />
        </View>
        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

function FootCard({
  tone,
  label,
  sub,
  selected,
  onPress,
}: {
  tone: "left" | "right";
  label: string;
  sub: string;
  selected: boolean;
  onPress: () => void;
}) {
  const { c } = useTheme();
  const accent = tone === "left" ? c.orange : c.blue;
  return (
    <Pressable
      onPress={onPress}
      style={[
        footCardStyle.card,
        { borderColor: selected ? accent : accent + "47", backgroundColor: selected ? accent + "2b" : accent + "12" },
      ]}
    >
      <View style={[footCardStyle.icon, { borderColor: accent }]}>
        <MaterialCommunityIcons name="shoe-cleat" size={26} color={accent} style={tone === "left" ? { transform: [{ scaleX: -1 }] } : undefined} />
      </View>
      <AppText variant="condensedBold" size={13} uppercase spacing={1} color={accent}>
        {label}
      </AppText>
      <AppText size={10} muted center style={{ lineHeight: 14 }}>
        {sub}
      </AppText>
    </Pressable>
  );
}

const footCardStyle = StyleSheet.create({
  card: { flex: 1, borderRadius: radius.lg, borderWidth: 1.5, paddingVertical: 14, paddingHorizontal: 10, alignItems: "center", gap: 8 },
  icon: { width: 56, height: 56, borderRadius: 28, borderWidth: 1.5, alignItems: "center", justifyContent: "center" },
});

function PickerField({
  label,
  value,
  placeholder,
  options,
  onSelect,
}: {
  label: string;
  value: string;
  placeholder: string;
  options: string[];
  onSelect: (v: string) => void;
}) {
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const [open, setOpen] = useState(false);
  return (
    <View style={{ flex: 1, gap: 3 }}>
      <AppText variant="semibold" size={9} muted uppercase spacing={1.4}>
        {label}
      </AppText>
      <Pressable style={styles.select} onPress={() => setOpen((o) => !o)}>
        <AppText size={13} color={value ? c.white : c.placeholder}>
          {value || placeholder}
        </AppText>
        <MaterialCommunityIcons name={open ? "chevron-up" : "chevron-down"} size={16} color={c.muted} />
      </Pressable>
      {open ? (
        <View style={styles.options}>
          {options.map((o) => (
            <Pressable
              key={o}
              style={styles.option}
              onPress={() => {
                onSelect(o);
                setOpen(false);
              }}
            >
              <AppText size={13} color={o === value ? c.orange : c.white}>
                {o}
              </AppText>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: c.bg },
    bgGlow: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(232,77,26,0.06)" },
    content: { alignItems: "center", paddingHorizontal: 22, paddingTop: 24 },
    logoBadge: {
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: c.overlay,
      borderWidth: 0.5,
      borderColor: c.borderStrong,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 8,
    },
    footCards: { flexDirection: "row", gap: 9, width: "100%", marginBottom: 16 },
    divider: { flexDirection: "row", alignItems: "center", gap: 8, width: "100%", marginBottom: 14 },
    line: { flex: 1, height: 1, backgroundColor: c.border },
    row: { flexDirection: "row", gap: 8 },
    select: {
      backgroundColor: c.inputBg,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: radius.sm,
      paddingHorizontal: 10,
      paddingVertical: 10,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    options: { backgroundColor: c.card2, borderWidth: 0.5, borderColor: c.border, borderRadius: radius.sm, overflow: "hidden" },
    option: { paddingHorizontal: 12, paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: c.border },
  });
}
