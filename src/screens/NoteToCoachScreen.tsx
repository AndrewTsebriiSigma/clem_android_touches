import React, { useEffect, useMemo, useState } from "react";
import { View, ScrollView, StyleSheet, TextInput } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { radius } from "../theme/spacing";
import { fonts } from "../theme/typography";
import { AppText } from "../components/ui/AppText";
import { Button } from "../components/ui/Button";
import { Chip } from "../components/ui/Chip";
import { Input } from "../components/ui/Input";
import { Slider } from "../components/ui/Slider";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { ScreenHeader } from "../components/layout/ScreenHeader";
import { TEACH_OPTIONS } from "../lib/constants";
import { getCoachNote, saveCoachNote, emptyCoachNote } from "../storage";
import { exportPdf, shareText } from "../services/pdfService";
import type { CoachInfo, CoachNote } from "../types";

export function NoteToCoachScreen() {
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const [note, setNote] = useState<CoachNote>(emptyCoachNote);

  useEffect(() => {
    getCoachNote().then(setNote);
  }, []);

  function persist(next: CoachNote) {
    setNote(next);
    saveCoachNote(next);
  }
  function setCoachField(key: keyof CoachInfo, v: string) {
    setNote((n) => ({ ...n, coach: { ...n.coach, [key]: v } }));
  }
  function toggleTeach(t: string) {
    const teach = note.teach.includes(t) ? note.teach.filter((x) => x !== t) : [...note.teach, t];
    persist({ ...note, teach });
  }
  function setGrade(key: keyof CoachNote["grades"], v: number) {
    persist({ ...note, grades: { ...note.grades, [key]: v } });
  }

  async function share() {
    saveCoachNote(note);
    const coachName = [note.coach.name, note.coach.surname].filter(Boolean).join(" ").trim() || "-";
    const msg = [
      "TOUCHES — Note to Coach",
      `Coach: ${coachName}${note.coach.role ? " (" + note.coach.role + ")" : ""}`,
      `Liked: ${note.liked || "-"}`,
      `Would change: ${note.change || "-"}`,
      `Want more: ${note.more || "-"}`,
      `Teach me: ${note.teach.join(", ") || "-"}`,
      `Grades — Coach ${note.grades.coach}/10, Asst ${note.grades.assistant}/10, Trainer ${note.grades.trainer}/10`,
    ].join("\n");
    await shareText(msg);
  }

  async function pdf() {
    saveCoachNote(note);
    const coachName = [note.coach.name, note.coach.surname].filter(Boolean).join(" ").trim() || "-";
    const html = `
      <h2>Coach</h2>
      <div class="row"><span class="k">Name</span><span class="v">${coachName}</span></div>
      <div class="row"><span class="k">Role</span><span class="v">${note.coach.role || "-"}</span></div>
      <div class="row"><span class="k">Team</span><span class="v">${note.coach.team || "-"}</span></div>
      <div class="row"><span class="k">Email</span><span class="v">${note.coach.email || "-"}</span></div>
      <div class="row"><span class="k">Phone</span><span class="v">${note.coach.phone || "-"}</span></div>
      <h2>Feedback</h2>
      <div class="row"><span class="k">Liked</span><span class="v">${note.liked || "-"}</span></div>
      <div class="row"><span class="k">Would change</span><span class="v">${note.change || "-"}</span></div>
      <div class="row"><span class="k">Want more</span><span class="v">${note.more || "-"}</span></div>
      <div class="row"><span class="k">Teach me</span><span class="v">${note.teach.join(", ") || "-"}</span></div>
      <h2>Coaching Staff Grades</h2>
      <div class="row"><span class="k">Coach</span><span class="v">${note.grades.coach}/10</span></div>
      <div class="row"><span class="k">Asst. Coach</span><span class="v">${note.grades.assistant}/10</span></div>
      <div class="row"><span class="k">Trainer</span><span class="v">${note.grades.trainer}/10</span></div>`;
    await exportPdf("Note to Coach", html);
  }

  return (
    <ScreenWrapper showAppHeader>
      <ScreenHeader title="Note to Coach" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Coach summary card */}
        <View style={styles.coachCard}>
          <View style={styles.coachAvatar}>
            <MaterialCommunityIcons name="whistle" size={24} color={c.orange} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="condensedBold" size={18} uppercase numberOfLines={1}>
              {[note.coach.name, note.coach.surname].filter(Boolean).join(" ").trim() || "Your Coach"}
            </AppText>
            <AppText size={10} muted numberOfLines={1}>
              {[note.coach.role || "Role not set", note.coach.team].filter(Boolean).join(" · ")}
            </AppText>
            {(note.coach.email || note.coach.phone) ? (
              <AppText size={10} muted numberOfLines={1} style={{ marginTop: 1 }}>
                {[note.coach.email, note.coach.phone].filter(Boolean).join(" · ")}
              </AppText>
            ) : null}
          </View>
        </View>

        {/* Coach details form */}
        <View style={styles.formCard}>
          <AppText variant="semibold" size={10} uppercase spacing={1} muted style={{ marginBottom: 8 }}>
            Coach details
          </AppText>
          <View style={styles.inputRow}>
            <Input label="First Name" placeholder="First name" value={note.coach.name} onChangeText={(t) => setCoachField("name", t)} onBlur={() => saveCoachNote(note)} />
            <Input label="Surname" placeholder="Surname" value={note.coach.surname} onChangeText={(t) => setCoachField("surname", t)} onBlur={() => saveCoachNote(note)} />
          </View>
          <View style={[styles.inputRow, { marginTop: 8 }]}>
            <Input label="Role" placeholder="e.g. Head Coach" value={note.coach.role} onChangeText={(t) => setCoachField("role", t)} onBlur={() => saveCoachNote(note)} />
            <Input label="Team / Club" placeholder="Team name" value={note.coach.team} onChangeText={(t) => setCoachField("team", t)} onBlur={() => saveCoachNote(note)} />
          </View>
          <View style={[styles.inputRow, { marginTop: 8 }]}>
            <Input label="Email" placeholder="Email" keyboardType="email-address" autoCapitalize="none" value={note.coach.email} onChangeText={(t) => setCoachField("email", t)} onBlur={() => saveCoachNote(note)} />
            <Input label="Phone" placeholder="Phone" keyboardType="phone-pad" value={note.coach.phone} onChangeText={(t) => setCoachField("phone", t)} onBlur={() => saveCoachNote(note)} />
          </View>
        </View>

        <View style={styles.block}>
          <Field styles={styles} label="What I liked about the session / game" value={note.liked} onChange={(t) => setNote((n) => ({ ...n, liked: t }))} onBlur={() => saveCoachNote(note)} placeholder="Share what went well…" />
          <Field styles={styles} label="What I would change" value={note.change} onChange={(t) => setNote((n) => ({ ...n, change: t }))} onBlur={() => saveCoachNote(note)} placeholder="Honest feedback for improvement…" />
          <Field styles={styles} label="I would like to do more" value={note.more} onChange={(t) => setNote((n) => ({ ...n, more: t }))} onBlur={() => saveCoachNote(note)} placeholder="More drills, more games, more…" />
        </View>

        <View style={styles.divider} />
        <View style={styles.block}>
          <AppText variant="semibold" size={10} uppercase spacing={1} muted style={{ marginBottom: 8 }}>
            Teach me how to:
          </AppText>
          <View style={styles.chips}>
            {TEACH_OPTIONS.map((t) => (
              <Chip key={t} label={t} selected={note.teach.includes(t)} onPress={() => toggleTeach(t)} />
            ))}
          </View>
        </View>

        <View style={styles.divider} />
        <View style={{ paddingHorizontal: 14, paddingTop: 8 }}>
          <AppText variant="semibold" size={10} uppercase spacing={1} muted style={{ marginBottom: 10 }}>
            Grade your coaching staff
          </AppText>
          <GradeRow label="Coach" value={note.grades.coach} onChange={(v) => setGrade("coach", v)} />
          <GradeRow label="Asst. Coach" value={note.grades.assistant} onChange={(v) => setGrade("assistant", v)} />
          <GradeRow label="Trainer" value={note.grades.trainer} onChange={(v) => setGrade("trainer", v)} />
        </View>

        <View style={styles.actionBar}>
          <Button label="Reset" variant="ghost" icon="refresh" onPress={() => persist(emptyCoachNote)} flex />
          <Button label="Share" variant="soft" icon="share-variant" onPress={share} flex />
          <Button label="PDF" icon="file-outline" onPress={pdf} flex />
        </View>
        <View style={{ height: 8 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

function Field({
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

function GradeRow({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 8 }}>
      <AppText size={12} variant="semibold" style={{ flex: 1 }}>
        {label}
      </AppText>
      <View style={{ flex: 2 }}>
        <Slider value={value} max={10} onChange={onChange} />
      </View>
      <AppText variant="condensedBold" size={16} color={c.orange} style={{ width: 24, textAlign: "right" }}>
        {value}
      </AppText>
    </View>
  );
}

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    coachCard: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      marginHorizontal: 10,
      marginTop: 10,
      marginBottom: 8,
      padding: 12,
      borderRadius: radius.lg,
      borderWidth: 0.5,
      borderColor: c.orangeBorder,
      backgroundColor: c.card,
    },
    coachAvatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: c.orangeBg,
      alignItems: "center",
      justifyContent: "center",
    },
    formCard: {
      marginHorizontal: 10,
      marginBottom: 8,
      padding: 12,
      borderRadius: radius.lg,
      borderWidth: 0.5,
      borderColor: c.border,
      backgroundColor: c.card,
    },
    inputRow: { flexDirection: "row", gap: 8 },
    block: { paddingHorizontal: 14, paddingTop: 4, paddingBottom: 8 },
    divider: { height: 0.5, backgroundColor: c.border, marginHorizontal: 10 },
    chips: { flexDirection: "row", flexWrap: "wrap", gap: 5 },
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
    actionBar: { flexDirection: "row", gap: 7, paddingHorizontal: 10, paddingTop: 10 },
  });
}
