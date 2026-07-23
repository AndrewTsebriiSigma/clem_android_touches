import React, { useEffect, useMemo, useState } from "react";
import { View, ScrollView, StyleSheet, Pressable } from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { AppText } from "../components/ui/AppText";
import { Button } from "../components/ui/Button";
import { PlayerCard } from "../components/ui/PlayerCard";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { ScreenHeader } from "../components/layout/ScreenHeader";
import { EVALUATION_CATEGORIES, EVAL_GRADES } from "../lib/constants";
import { getEvaluation, saveEvaluation } from "../storage";
import { exportPdf } from "../services/pdfService";
import type { EvalRatings } from "../types";

export function EvaluationScreen() {
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const [ratings, setRatings] = useState<EvalRatings>({});

  useEffect(() => {
    getEvaluation().then(setRatings);
  }, []);

  function setGrade(category: string, skill: string, value: number) {
    const next = { ...ratings, [category]: { ...(ratings[category] || {}), [skill]: value } };
    setRatings(next);
    saveEvaluation(next);
  }

  async function share() {
    const body = Object.entries(EVALUATION_CATEGORIES)
      .map(([cat, skills]) => {
        const rows = skills
          .map((sk) => {
            const v = ratings[cat]?.[sk];
            const meta = EVAL_GRADES.find((g) => g.value === v);
            return `<div class="row"><span class="k">${sk}</span><span class="v">${meta ? meta.full : "—"}</span></div>`;
          })
          .join("");
        return `<h2>${cat}</h2>${rows}`;
      })
      .join("");
    await exportPdf("Player Evaluation", body);
  }

  return (
    <ScreenWrapper showAppHeader>
      <ScreenHeader title="Player Evaluation" />
      <ScrollView showsVerticalScrollIndicator={false} stickyHeaderIndices={[1]}>
        <PlayerCard />
        {/* Rating labels sit directly above the circle options and stay pinned. */}
        <View style={styles.gradeHeader}>
          <AppText size={9} uppercase spacing={1} muted style={{ flex: 1 }}>
            Rate each skill
          </AppText>
          <View style={styles.grades}>
            {EVAL_GRADES.map((g) => (
              <View key={g.value} style={styles.gradeHeadCol}>
                <AppText size={7} center variant="semibold" color={g.color} numberOfLines={2}>
                  {g.full}
                </AppText>
              </View>
            ))}
          </View>
        </View>
        {Object.entries(EVALUATION_CATEGORIES).map(([category, skills]) => (
          <View key={category}>
            <AppText variant="condensedBold" size={11} uppercase spacing={1.4} color={c.orange} style={styles.catTitle}>
              {category}
            </AppText>
            {skills.map((skill) => {
              const current = ratings[category]?.[skill];
              return (
                <View key={skill} style={styles.row}>
                  <AppText size={12} style={{ flex: 1, paddingRight: 8 }}>
                    {skill}
                  </AppText>
                  <View style={styles.grades}>
                    {EVAL_GRADES.map((g) => {
                      const active = current === g.value;
                      return (
                        <Pressable
                          key={g.value}
                          style={[styles.gradeBtn, active && { backgroundColor: g.color + "33", borderColor: g.color }]}
                          onPress={() => setGrade(category, skill, g.value)}
                        >
                          <AppText variant="semibold" size={9} color={active ? g.color : c.muted}>
                            {g.label}
                          </AppText>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              );
            })}
          </View>
        ))}
        <View style={styles.actionBar}>
          <Button label="Reset" variant="ghost" icon="refresh" onPress={() => { setRatings({}); saveEvaluation({}); }} flex />
          <Button label="Share Results" icon="share-variant" onPress={share} flex />
        </View>
        <View style={{ height: 8 }} />
      </ScrollView>
    </ScreenWrapper>
  );
}

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    gradeHeader: {
      flexDirection: "row",
      alignItems: "flex-end",
      paddingHorizontal: 13,
      paddingTop: 6,
      paddingBottom: 6,
      backgroundColor: c.bg,
      borderBottomWidth: 0.5,
      borderBottomColor: c.border,
    },
    gradeHeadCol: { width: 26, alignItems: "center", justifyContent: "flex-end" },
    catTitle: { paddingHorizontal: 13, paddingTop: 10, paddingBottom: 4 },
    row: { flexDirection: "row", alignItems: "center", paddingHorizontal: 13, paddingVertical: 5 },
    grades: { flexDirection: "row", gap: 4 },
    gradeBtn: {
      width: 26,
      height: 26,
      borderRadius: 13,
      borderWidth: 0.5,
      borderColor: c.border,
      backgroundColor: c.card,
      alignItems: "center",
      justifyContent: "center",
    },
    actionBar: { flexDirection: "row", gap: 7, paddingHorizontal: 10, paddingTop: 12 },
  });
}
