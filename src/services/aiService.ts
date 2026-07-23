// AI Football Coach client.
//
// The coaching backend (LangChain + OpenAI) is a server-side function that keeps
// the API key off-device (see /api/coach.js in the repo root, ready to deploy on
// Vercel). The app POSTs the chat + a read-only snapshot of the user's data and
// renders the coach reply. If no backend is configured, or the network is down,
// we fall back to the on-device keyword coach so the screen always works.
import Constants from "expo-constants";
import { localFallbackReply } from "../lib/constants";
import type { ChatMessage } from "../types";
import type { CoachAppContext } from "../lib/appContext";

function getApiUrl(): string {
  const fromEnv = process.env.EXPO_PUBLIC_COACH_API_URL;
  const fromExtra = (Constants.expoConfig?.extra as { coachApiUrl?: string } | undefined)?.coachApiUrl;
  return (fromEnv || fromExtra || "").trim();
}

export interface CoachResult {
  reply: string;
  degraded: boolean;
}

export async function getCoachReply(
  messages: ChatMessage[],
  appContext: CoachAppContext,
): Promise<CoachResult> {
  const url = getApiUrl();
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  const fallback = localFallbackReply(lastUser?.content || "");

  if (!url) {
    // No backend wired up yet — use the on-device coach.
    return { reply: fallback, degraded: true };
  }

  try {
    const apiMessages = messages
      .filter((m) => m.role === "user" || m.role === "assistant")
      .map((m) => ({ role: m.role, content: m.content }));

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: apiMessages, appContext }),
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (res.ok) {
      const data = (await res.json()) as { reply?: string; degraded?: boolean };
      const reply = (data.reply || "").trim();
      if (reply) return { reply, degraded: Boolean(data.degraded) };
    }
  } catch {
    /* network / timeout — fall through to local coach */
  }

  return { reply: fallback, degraded: true };
}
