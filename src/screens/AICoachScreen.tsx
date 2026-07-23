import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme/ThemeProvider";
import type { AppColors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { AppText } from "../components/ui/AppText";
import { ScreenWrapper } from "../components/layout/ScreenWrapper";
import { AI_OPENING_MESSAGE, AI_SUGGESTED_QUESTIONS } from "../lib/constants";
import { getAIHistory, saveAIHistory, clearAIHistory } from "../storage";
import { buildAppContext } from "../lib/appContext";
import { getCoachReply } from "../services/aiService";
import type { ChatMessage } from "../types";

export function AICoachScreen() {
  const { c } = useTheme();
  const styles = useMemo(() => makeStyles(c), [c]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: AI_OPENING_MESSAGE, ts: Date.now() },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    getAIHistory().then((saved) => {
      if (saved && saved.length) {
        setMessages(saved);
        setShowSuggestions(false);
      }
    });
  }, []);

  useEffect(() => {
    saveAIHistory(messages);
    requestAnimationFrame(() => scrollRef.current?.scrollToEnd({ animated: true }));
  }, [messages, loading]);

  async function send(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;
    setShowSuggestions(false);
    setInput("");
    const next: ChatMessage[] = [...messages, { role: "user", content: msg, ts: Date.now() }];
    setMessages(next);
    setLoading(true);

    try {
      const appContext = await buildAppContext();
      const { reply } = await getCoachReply(next, appContext);
      setMessages((prev) => [...prev, { role: "assistant", content: reply, ts: Date.now() }]);
    } finally {
      setLoading(false);
    }
  }

  async function newChat() {
    await clearAIHistory();
    setMessages([{ role: "assistant", content: AI_OPENING_MESSAGE, ts: Date.now() }]);
    setShowSuggestions(true);
  }

  return (
    <ScreenWrapper showAppHeader showFooter={false}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 88 : 0}
      >
        {/* AI header strip */}
        <View style={styles.aiHeader}>
          <View style={styles.aiAvatar}>
            <MaterialCommunityIcons name="robot" size={15} color={c.orange} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="condensedBold" size={12} uppercase spacing={0.6}>
              AIPlayerAgent
            </AppText>
            <AppText size={8} muted>
              Powered by Footballer Athletics™ · Coach Clem Murdock
            </AppText>
          </View>
          <Pressable style={styles.newChat} onPress={newChat} hitSlop={8}>
            <MaterialCommunityIcons name="refresh" size={11} color={c.muted} />
            <AppText size={10} muted>
              New Chat
            </AppText>
          </Pressable>
        </View>

        {showSuggestions ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.suggestRow}
            style={styles.suggestWrap}
          >
            {AI_SUGGESTED_QUESTIONS.map((q) => (
              <Pressable key={q} style={styles.suggestChip} onPress={() => send(q)}>
                <AppText size={10} color={c.orange}>
                  {q}
                </AppText>
              </Pressable>
            ))}
          </ScrollView>
        ) : null}

        <ScrollView ref={scrollRef} style={{ flex: 1 }} contentContainerStyle={styles.chatArea}>
          {messages.map((m, i) =>
            m.role === "assistant" ? (
              <View key={i} style={styles.aiMsg}>
                <View style={styles.bubbleAi}>
                  <AppText variant="semibold" size={9} uppercase spacing={0.6} color={c.orange} style={{ marginBottom: 2 }}>
                    Coach
                  </AppText>
                  <AppText size={12} style={{ lineHeight: 18 }}>
                    {m.content}
                  </AppText>
                </View>
              </View>
            ) : (
              <View key={i} style={styles.userMsg}>
                <View style={styles.bubbleUser}>
                  <AppText size={12} color="#fff" style={{ lineHeight: 18 }}>
                    {m.content}
                  </AppText>
                </View>
              </View>
            ),
          )}
          {loading ? (
            <View style={styles.aiMsg}>
              <View style={[styles.bubbleAi, { flexDirection: "row", gap: 4 }]}>
                <View style={styles.typingDot} />
                <View style={styles.typingDot} />
                <View style={styles.typingDot} />
              </View>
            </View>
          ) : null}
        </ScrollView>

        <View style={styles.inputRow}>
          <TextInput
            value={input}
            onChangeText={setInput}
            onSubmitEditing={() => send()}
            placeholder="Challenge me, Coach..."
            placeholderTextColor={c.placeholder}
            style={styles.input}
            returnKeyType="send"
          />
          <Pressable style={styles.sendBtn} onPress={() => send()}>
            <MaterialCommunityIcons name="send" size={14} color="#fff" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}

function makeStyles(c: AppColors) {
  return StyleSheet.create({
    aiHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingHorizontal: 10,
      paddingVertical: 8,
      backgroundColor: c.orangeBg,
      borderTopWidth: 0.5,
      borderBottomWidth: 0.5,
      borderColor: c.orangeBorder,
    },
    aiAvatar: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: c.orangeBg,
      borderWidth: 0.5,
      borderColor: c.orangeBorder,
      alignItems: "center",
      justifyContent: "center",
    },
    newChat: { flexDirection: "row", alignItems: "center", gap: 3 },
    suggestWrap: { maxHeight: 44, borderBottomWidth: 0.5, borderBottomColor: c.border },
    suggestRow: { gap: 5, paddingHorizontal: 10, paddingVertical: 8, alignItems: "center" },
    suggestChip: {
      paddingHorizontal: 9,
      paddingVertical: 5,
      borderRadius: 20,
      borderWidth: 0.5,
      borderColor: c.orangeBorder,
      backgroundColor: c.orangeBgSoft,
    },
    chatArea: { padding: 10, gap: 8 },
    aiMsg: { maxWidth: "86%", alignSelf: "flex-start" },
    userMsg: { maxWidth: "86%", alignSelf: "flex-end" },
    bubbleAi: {
      backgroundColor: c.card,
      borderWidth: 0.5,
      borderColor: c.border,
      borderLeftWidth: 2,
      borderLeftColor: c.orange,
      borderRadius: 10,
      borderTopLeftRadius: 0,
      padding: 9,
    },
    bubbleUser: { backgroundColor: c.orange, borderRadius: 10, borderTopRightRadius: 0, padding: 9 },
    typingDot: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: c.orange },
    inputRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 7,
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderTopWidth: 0.5,
      borderTopColor: c.border,
    },
    input: {
      flex: 1,
      backgroundColor: c.card,
      borderWidth: 0.5,
      borderColor: c.border,
      borderRadius: 20,
      paddingHorizontal: 12,
      paddingVertical: 9,
      color: c.white,
      fontFamily: fonts.body,
      fontSize: 12,
    },
    sendBtn: { width: 30, height: 30, borderRadius: 15, backgroundColor: c.orange, alignItems: "center", justifyContent: "center" },
  });
}
