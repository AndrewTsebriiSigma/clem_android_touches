import { colors } from "../theme/colors";

/* ───────────── AI Coach ───────────── */
export const AI_SUGGESTED_QUESTIONS = [
  "My weak foot is terrible. Help.",
  "How do I get faster?",
  "What should I eat before a match?",
  "What does a false 9 do?",
  "How do I handle nerves?",
  "What's my 30-Day Challenge streak?",
  "How do I impress a coach at tryouts?",
];

export const AI_OPENING_MESSAGE =
  "Coach here. What do you want to work on today? Ask me anything about your game — technique, tactics, fitness, or mindset. I'm here to make you better. Let's go.";

export const AI_FALLBACK_RESPONSES: Record<string, string> = {
  default:
    "Good. Here is what 35 years of coaching tells me: master the basics, repeat them daily, and never let a touch be lazy. Consistency is the only secret. Your task today — pick one weakness and do 100 reps on it before you put this phone down. Go.",
  "weak foot":
    "Your weak foot is a weapon waiting to be unlocked. 100 sole rolls. Each foot. Then 50 passes against a wall with the weak foot only. Right now. Before you do anything else. Go.",
  eat: "Two to three hours before a match: oats, eggs, a banana. Complex carbs, protein, natural sugar. No heavy food. No fried food. Hydrate from the night before. Today's task: plan tomorrow's pre-game meal now.",
  speed:
    "Speed is trained. Short sprints — 10m, 20m, 30m — full recovery between reps, two to three times a week. Work your first three steps; acceleration beats top speed in football. Do 10 sprint starts today.",
  "false 9":
    "The false 9 drops deep from the striker position to create space for midfielders running through. They must be comfortable under pressure, have elite vision, and shoot from distance. Think Messi at Barcelona, 2009-2012.",
  confidence:
    "Mistakes mean you're trying. Good. Now reset in one breath and demand the ball again. Confidence is built in training, not borrowed on match day. Today: do one thing you're scared to try, 20 times.",
  nerves:
    "Nerves mean you care — that's fuel. Four seconds in, four seconds out. Focus only on your first five minutes and your first clean touch. Prepare so well your body works while your mind stays calm. Breathe and go.",
  tryout:
    "At a tryout, coaches watch your first touch, your work rate without the ball, and your attitude after a mistake. Be the loudest worker on the pitch. Sprint back every time. Today: practise receiving on the half-turn, 50 reps.",
};

export function localFallbackReply(text: string): string {
  const t = text.toLowerCase();
  if (t.includes("weak") || t.includes("foot")) return AI_FALLBACK_RESPONSES["weak foot"];
  if (t.includes("eat") || t.includes("food") || t.includes("nutrition") || t.includes("meal"))
    return AI_FALLBACK_RESPONSES.eat;
  if (t.includes("fast") || t.includes("speed") || t.includes("quick")) return AI_FALLBACK_RESPONSES.speed;
  if (t.includes("false") || t.includes(" 9")) return AI_FALLBACK_RESPONSES["false 9"];
  if (t.includes("confiden") || t.includes("mistake")) return AI_FALLBACK_RESPONSES.confidence;
  if (t.includes("nerv") || t.includes("anxious") || t.includes("fear") || t.includes("night before"))
    return AI_FALLBACK_RESPONSES.nerves;
  if (t.includes("tryout") || t.includes("impress")) return AI_FALLBACK_RESPONSES.tryout;
  return AI_FALLBACK_RESPONSES.default;
}

/* ───────────── 30-Day Challenge ───────────── */
export interface ChallengeDay {
  day: number;
  name: string;
  reps: string;
  feet: string;
  tip: string;
}

export const CHALLENGE_30: ChallengeDay[] = [
  { day: 1, name: "Toe Taps", reps: "100 REPS", feet: "both feet", tip: "Alternate feet fast. Stay on your toes." },
  { day: 2, name: "Inside Rolls", reps: "50 EACH FOOT", feet: "each foot", tip: "Roll the ball with the inside of your foot. Controlled." },
  { day: 3, name: "Sole Rolls", reps: "50 EACH FOOT", feet: "each foot", tip: "Use the sole to roll the ball side to side. Stay low." },
  { day: 4, name: "Figure Eights", reps: "100 REPS", feet: "around cone", tip: "Weave in a figure eight. Head up throughout." },
  { day: 5, name: "Outside Cuts", reps: "50 EACH FOOT", feet: "each foot", tip: "Sharp cut with the outside of your foot. Plant and go." },
  { day: 6, name: "Toe Tap Bursts", reps: "75 REPS FAST", feet: "both feet", tip: "Maximum speed. No lazy taps. Explosive tempo." },
  { day: 7, name: "Inside/Outside Combo", reps: "100 REPS", feet: "both feet", tip: "Inside touch then outside touch. Find your rhythm." },
  { day: 8, name: "V-Cuts", reps: "50 EACH FOOT", feet: "each foot", tip: "Pull ball back with sole, cut at 45 degrees." },
  { day: 9, name: "Juggling", reps: "3x MAX REPS", feet: "beat your record", tip: "Three attempts. Count every time. Beat your best." },
  { day: 10, name: "Step-Overs", reps: "50 EACH FOOT", feet: "each foot", tip: "Sell the dummy. Make it convincing." },
  { day: 11, name: "Quick Feet", reps: "100 REPS", feet: "side to side", tip: "Tap the ball side to side as fast as possible." },
  { day: 12, name: "Cruyff Turns", reps: "50 EACH FOOT", feet: "each foot", tip: "Fake the pass. Pull back. Turn sharp." },
  { day: 13, name: "Sole Tap + Roll", reps: "100 REPS", feet: "both feet", tip: "Tap with sole then roll across. Rhythm." },
  { day: 14, name: "REST DAY", reps: "STRETCH + RECOVER", feet: "full body", tip: "Foam roll, stretch, hydrate. Recovery is training." },
  { day: 15, name: "Inside Hook Cuts", reps: "50 EACH FOOT", feet: "each foot", tip: "Hook with the inside. Change direction sharp." },
  { day: 16, name: "Juggling", reps: "BEAT DAY 9", feet: "beat your record", tip: "You have had a week of ball work. It shows. Beat it." },
  { day: 17, name: "Toe Tap + Turn", reps: "100 REPS", feet: "both feet", tip: "Two toe taps then a 180 turn. Repeat." },
  { day: 18, name: "Outside Hook Cuts", reps: "50 EACH FOOT", feet: "each foot", tip: "Outside of foot. Sharp change of direction." },
  { day: 19, name: "Scissors", reps: "50 EACH FOOT", feet: "each foot", tip: "Step over with conviction. Make a defender believe it." },
  { day: 20, name: "Two-Touch Passing", reps: "100 TOUCHES", feet: "wall/partner", tip: "Control. Pass. Control. Pass. Sharp and accurate." },
  { day: 21, name: "REST DAY", reps: "VISUALISE 10 MIN", feet: "mental training", tip: "Eyes closed. See yourself playing at your best." },
  { day: 22, name: "Inside Roll + Push", reps: "50 EACH FOOT", feet: "each foot", tip: "Roll inward, push with outside. One move, two touches." },
  { day: 23, name: "Fast Foot Ladder", reps: "10 SETS", feet: "both feet", tip: "Mark squares with tape. Maximum speed." },
  { day: 24, name: "Roulette Turn", reps: "50 EACH DIRECTION", feet: "both", tip: "Fake shot, spin, protect the ball. Zidane turn." },
  { day: 25, name: "Drag Back + Turn", reps: "50 EACH FOOT", feet: "each foot", tip: "Drag ball back with sole. Turn 180. Accelerate." },
  { day: 26, name: "Toe Tap Sprint", reps: "10 SPRINT SETS", feet: "both feet", tip: "10 toe taps then sprint 10 metres. Full intensity." },
  { day: 27, name: "Sole + Figure Eight", reps: "100 REPS", feet: "both feet", tip: "Combine Day 3 and Day 4. Advanced mastery." },
  { day: 28, name: "Juggling", reps: "FINAL RECORD", feet: "beat all previous", tip: "Last juggling test. 28 days of training behind you." },
  { day: 29, name: "Your Best Drill", reps: "100 REPS", feet: "your choice", tip: "The drill you improved most this month. Own it." },
  { day: 30, name: "Full Ball Mastery", reps: "10 MIN NON-STOP", feet: "all", tip: "Every drill. All 30 days back to back. This is who you are now." },
];

export const CHALLENGE_QUOTES = [
  "The mind trains the body. Feed it great images.",
  "Champions are made when no one is watching.",
  "Master the ball and the game gets simple.",
  "Repetition is the mother of skill.",
  "Your weak foot today is your strong foot in a month.",
];

/* ───────────── Match Day Prep ───────────── */
export interface MatchSection {
  title: string;
  emoji: string;
  color: string;
  items: string[];
}

export const MATCH_CHECKLIST: MatchSection[] = [
  {
    title: "Night Before",
    emoji: "🌙",
    color: colors.orange,
    items: [
      "Kit packed (shirt, shorts, socks, boots, shin pads)",
      "Water bottle filled and in bag",
      "Healthy dinner eaten (no heavy/fried food)",
      "Watched opponent or reviewed own game footage",
      "In bed by 10PM (9PM if under 14)",
      "Phone down 1 hour before sleep",
      "Visualisation completed — saw myself playing well",
    ],
  },
  {
    title: "Match Morning",
    emoji: "☀️",
    color: colors.blueLight,
    items: [
      "Good breakfast (oats, eggs, banana)",
      "Hydrated — 500ml water before leaving",
      "Boots cleaned and packed",
      "Shin pads in bag",
      "Travel planned — arriving 45 minutes early",
      "Focus music / routine done",
      "Coach's game plan reviewed",
    ],
  },
  {
    title: "At The Ground",
    emoji: "⚽",
    color: colors.green,
    items: [
      "Arrived on time",
      "Registered with coach",
      "Kit on",
      "Dynamic warm-up completed",
      "First touch warm-up done",
      "Mental focus set",
    ],
  },
];

export const MATCH_MOODS = [
  { emoji: "😤", label: "Fired up" },
  { emoji: "😎", label: "Focused" },
  { emoji: "😐", label: "Nervous" },
  { emoji: "💪", label: "Strong" },
];

/* ───────────── Touch Counter / Reflection / Note ───────────── */
export const TOUCH_ACTIONS = [
  { name: "Pass", icon: "arrow-right" },
  { name: "Dribble", icon: "run-fast" },
  { name: "Shot", icon: "target" },
  { name: "Goal", icon: "trophy-variant" },
  { name: "Header", icon: "soccer" },
  { name: "Tackle", icon: "shield" },
  { name: "Free Kick", icon: "circle-outline" },
  { name: "Corner", icon: "flag-variant" },
  { name: "Throw-in", icon: "swap-horizontal" },
] as const;

export const REFLECTION_SKILLS = [
  "Attacking", "Finishing", "Defending", "Tackling", "Long balls", "Trapping",
  "Transition", "Free kicks", "Marking", "Speed", "Penalties", "Endurance",
  "Corners", "Passing", "Leadership", "Decisions", "Support", "Create space",
  "Ball control", "Heading",
];

export const REFLECTION_SLIDERS = [
  "Endurance", "Energy", "Decision making", "Confidence", "Motivation", "Enjoyment",
  "Focus", "Performance", "First touch", "Passing", "Receiving", "Will",
  "Fitness", "Fun", "Will to win", "Team player",
];

export const TEACH_OPTIONS = [
  "Pass", "Shoot", "Dribble", "Tackle", "Head", "Defend",
  "Attack", "Scan", "Improve", "Learn", "Play", "Recover",
];

export const SQUAD_NUMBERS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"];

export const POSITIONS_LIST = ["Goalkeeper", "Defender", "Midfielder", "Forward", "Winger"];

export const COUNTRIES = [
  "Canada", "United States", "England", "Jamaica", "Nigeria", "Brazil",
  "France", "Germany", "Spain", "Argentina", "Other",
];

/* ───────────── Player Evaluation: 7 sections / 36 criteria ───────────── */
export const EVALUATION_CATEGORIES: Record<string, string[]> = {
  TECHNIQUE: [
    "Ability to play with both feet",
    "Passing",
    "Controlling and releasing",
    "Feinting and dribbling",
    "Shooting finishing",
    "Heading",
    "Tackling",
    "Playing without the ball",
  ],
  "PHYSICAL ATTRIBUTES": [
    "Strength (Explosiveness)",
    "Speed",
    "Endurance",
    "Suppleness (Mobility)",
    "Core Muscles",
  ],
  "TACTICAL AWARENESS": [
    "Reading the game",
    "Attacking one-on-one",
    "Defending one-on-one",
    "Technique under pressure",
  ],
  "CO-ORDINATION": [
    "Orientation",
    "Endurance",
    "Rhythm",
    "Differentiation",
    "Reaction",
    "Balance",
  ],
  "MENTAL STRENGTHS": [
    "Concentration",
    "Willpower / will to win",
    "Perseverance",
    "Confidence",
    "Willingness to take risks",
    "Creativity",
    "Aggression",
  ],
  "SOCIAL SKILLS": [
    "Communication",
    "Behavior / positive attitude",
    "Charisma / Personality",
    "Conscientiousness",
    "Team Player",
  ],
  "PHYSICAL STATE": ["General state of health"],
};

/* Evaluation grade meta (1 best .. 4 worst per the legend in the web app) */
export const EVAL_GRADES = [
  { value: 1, label: "VG", full: "Very Good", color: colors.blueLight },
  { value: 2, label: "G", full: "Good", color: colors.green },
  { value: 3, label: "A", full: "Average", color: colors.amber },
  { value: 4, label: "P", full: "Poor", color: colors.red },
];

/* Lineup 4-3-3 slots: x,y are percentages on the pitch (0-100) */
export interface LineupSlot {
  id: string;
  label: string;
  x: number;
  y: number;
}

export const LINEUP_433: LineupSlot[] = [
  { id: "gk", label: "GK", x: 50, y: 90 },
  { id: "lb", label: "LB", x: 18, y: 72 },
  { id: "lcb", label: "CB", x: 39, y: 76 },
  { id: "rcb", label: "CB", x: 61, y: 76 },
  { id: "rb", label: "RB", x: 82, y: 72 },
  { id: "lcm", label: "CM", x: 27, y: 50 },
  { id: "dm", label: "DM", x: 50, y: 54 },
  { id: "rcm", label: "CM", x: 73, y: 50 },
  { id: "lw", label: "LW", x: 22, y: 24 },
  { id: "st", label: "ST", x: 50, y: 18 },
  { id: "rw", label: "RW", x: 78, y: 24 },
];

// Every formation reuses the SAME 11 slot ids so player names stay linked to the
// roster when the formation changes — only the label/position on the pitch moves.
export const FORMATIONS: Record<string, LineupSlot[]> = {
  "4-3-3": LINEUP_433,
  "4-4-2": [
    { id: "gk", label: "GK", x: 50, y: 90 },
    { id: "lb", label: "LB", x: 16, y: 72 },
    { id: "lcb", label: "CB", x: 39, y: 77 },
    { id: "rcb", label: "CB", x: 61, y: 77 },
    { id: "rb", label: "RB", x: 84, y: 72 },
    { id: "lcm", label: "LM", x: 16, y: 48 },
    { id: "dm", label: "CM", x: 39, y: 52 },
    { id: "rcm", label: "CM", x: 61, y: 52 },
    { id: "lw", label: "RM", x: 84, y: 48 },
    { id: "st", label: "ST", x: 39, y: 20 },
    { id: "rw", label: "ST", x: 61, y: 20 },
  ],
  "4-2-3-1": [
    { id: "gk", label: "GK", x: 50, y: 90 },
    { id: "lb", label: "LB", x: 16, y: 73 },
    { id: "lcb", label: "CB", x: 39, y: 78 },
    { id: "rcb", label: "CB", x: 61, y: 78 },
    { id: "rb", label: "RB", x: 84, y: 73 },
    { id: "lcm", label: "DM", x: 38, y: 58 },
    { id: "dm", label: "DM", x: 62, y: 58 },
    { id: "rcm", label: "CAM", x: 50, y: 40 },
    { id: "lw", label: "LW", x: 18, y: 30 },
    { id: "st", label: "ST", x: 50, y: 16 },
    { id: "rw", label: "RW", x: 82, y: 30 },
  ],
  "3-5-2": [
    { id: "gk", label: "GK", x: 50, y: 90 },
    { id: "lb", label: "CB", x: 30, y: 78 },
    { id: "lcb", label: "CB", x: 50, y: 80 },
    { id: "rcb", label: "CB", x: 70, y: 78 },
    { id: "rb", label: "LWB", x: 12, y: 52 },
    { id: "lcm", label: "CM", x: 35, y: 54 },
    { id: "dm", label: "CM", x: 50, y: 58 },
    { id: "rcm", label: "CM", x: 65, y: 54 },
    { id: "lw", label: "RWB", x: 88, y: 52 },
    { id: "st", label: "ST", x: 39, y: 20 },
    { id: "rw", label: "ST", x: 61, y: 20 },
  ],
};

export const FORMATION_NAMES = Object.keys(FORMATIONS);

export function formationSlots(formation: string): LineupSlot[] {
  return FORMATIONS[formation] ?? LINEUP_433;
}
