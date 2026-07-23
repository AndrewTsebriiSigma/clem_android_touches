import React, { useEffect, useMemo, useState } from "react";
import { View, ScrollView, StyleSheet, Pressable, Image } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { radius } from "../theme/spacing";
import { AppText } from "../components/ui/AppText";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { ScreenHeader } from "../components/layout/ScreenHeader";
import { useApp } from "../context/AppProvider";
import type { PlayerProfile, Foot } from "../types";

export function RegisterScreen() {
  const navigation = useNavigation<any>();
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const { profile, saveProfile } = useApp();
  const [form, setForm] = useState<PlayerProfile>(profile);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  function set<K extends keyof PlayerProfile>(key: K, value: PlayerProfile[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function pickPhoto() {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!res.canceled && res.assets[0]) set("photoUri", res.assets[0].uri);
  }

  async function save() {
    await saveProfile(form);
    // After saving, return the player to the Home screen.
    navigation.navigate("Home");
  }

  return (
    <ScreenWrapper showAppHeader>
      <ScreenHeader title="Player Registration" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 10, paddingBottom: 14 }}>
        {/* Dominant foot — kept at the very top, before the registration form */}
        <View style={styles.footCard}>
          <AppText variant="semibold" size={9} muted uppercase spacing={1.4} style={{ marginBottom: 8 }}>
            Dominant Foot
          </AppText>
          <View style={styles.footRow}>
            {(["left", "right"] as Foot[]).map((f) => {
              const accent = f === "left" ? c.orange : c.blue;
              const active = form.activeFooter === f;
              return (
                <Pressable
                  key={f}
                  style={[styles.footBtn, active && { backgroundColor: accent + "26", borderColor: accent }]}
                  onPress={() => set("activeFooter", f)}
                >
                  <MaterialCommunityIcons
                    name="shoe-cleat"
                    size={18}
                    color={active ? accent : c.muted}
                    style={f === "left" ? { transform: [{ scaleX: -1 }] } : undefined}
                  />
                  <AppText variant="condensedBold" size={12} uppercase color={active ? accent : c.muted}>
                    {f === "left" ? "Left Footer" : "Right Footer"}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          <Pressable style={styles.photoWrap} onPress={pickPhoto}>
            <View style={styles.photo}>
              {form.photoUri ? (
                <Image source={{ uri: form.photoUri }} style={styles.photoImg} />
              ) : (
                <MaterialCommunityIcons name="camera-plus-outline" size={22} color={c.muted} />
              )}
            </View>
            <AppText size={10} muted style={{ marginTop: 6 }}>
              Photo placeholder · tap to change
            </AppText>
          </Pressable>

          <View style={styles.row}>
            <Input label="Full Name" placeholder="Full name" value={form.fullName} onChangeText={(t) => set("fullName", t)} />
            <Input label="Date of Birth" placeholder="DOB" value={form.dob} onChangeText={(t) => set("dob", t)} />
          </View>
          <View style={styles.row}>
            <Input label="Age" placeholder="Age" keyboardType="number-pad" value={form.age} onChangeText={(t) => set("age", t)} />
            <Input label="Place of Birth" placeholder="City" value={form.placeOfBirth} onChangeText={(t) => set("placeOfBirth", t)} />
          </View>
          <View style={styles.row}>
            <Input label="Country" placeholder="Country" value={form.country} onChangeText={(t) => set("country", t)} />
            <Input label="Position" placeholder="Position / No." value={form.position} onChangeText={(t) => set("position", t)} />
          </View>
          <Input label="Email" placeholder="Email address" keyboardType="email-address" autoCapitalize="none" value={form.email} onChangeText={(t) => set("email", t)} containerStyle={{ marginTop: 8 }} />
          <View style={[styles.row, { marginTop: 8 }]}>
            <Input label="Cell Phone" placeholder="Phone" keyboardType="phone-pad" value={form.phone} onChangeText={(t) => set("phone", t)} />
            <Input label="Instagram" placeholder="@handle" autoCapitalize="none" value={form.instagram} onChangeText={(t) => set("instagram", t)} />
          </View>
          <View style={[styles.row, { marginTop: 8 }]}>
            <Input label="Club" placeholder="Club name" value={form.club} onChangeText={(t) => set("club", t)} />
            <Input label="Team" placeholder="Team name" value={form.team} onChangeText={(t) => set("team", t)} />
          </View>
          <View style={[styles.row, { marginTop: 8 }]}>
            <Input label="Level" placeholder="e.g. Academy" value={form.level} onChangeText={(t) => set("level", t)} />
            <Input label="Division" placeholder="e.g. U16" value={form.division} onChangeText={(t) => set("division", t)} />
          </View>
          <Input label="Favourite Team" placeholder="e.g. Arsenal FC" value={form.favouriteTeam} onChangeText={(t) => set("favouriteTeam", t)} containerStyle={{ marginTop: 8 }} />
          <Input label="Favourite Player" placeholder="e.g. Lionel Messi" value={form.favouritePlayer} onChangeText={(t) => set("favouritePlayer", t)} containerStyle={{ marginTop: 8 }} />
        </View>

        <Button label="Save Profile" icon="content-save" onPress={save} />
        <View style={{ height: 8 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    footCard: {
      backgroundColor: c.card,
      borderWidth: 0.5,
      borderColor: c.border,
      borderRadius: radius.lg,
      padding: 14,
      marginTop: 10,
    },
    card: {
      backgroundColor: c.card,
      borderWidth: 0.5,
      borderColor: c.border,
      borderRadius: radius.lg,
      padding: 14,
      marginTop: 10,
      marginBottom: 10,
    },
    photoWrap: { alignItems: "center", marginBottom: 12 },
    photo: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: c.overlay,
      borderWidth: 0.5,
      borderColor: c.borderStrong,
      borderStyle: "dashed",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    },
    photoImg: { width: 72, height: 72, borderRadius: 36 },
    row: { flexDirection: "row", gap: 8 },
    footRow: { flexDirection: "row", gap: 8 },
    footBtn: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 7,
      paddingVertical: 11,
      borderRadius: radius.sm,
      borderWidth: 0.5,
      borderColor: c.border,
    },
  });
}
