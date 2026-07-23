export type RootStackParamList = {
  Splash: undefined;
  Tabs: { screen?: keyof TabParamList } | undefined;
};

// Screens reachable as sub-pages. They live inside each tab's stack so the
// bottom navigation bar stays visible at all times.
export type AppStackParamList = {
  Home: undefined;
  Counter: undefined;
  Stats: undefined;
  Coach: undefined;
  Settings: undefined;
  Register: undefined;
  Passport: undefined;
  Challenge: undefined;
  MatchPrep: undefined;
  Reflection: undefined;
  Evaluation: undefined;
  Lineup: undefined;
  Roster: undefined;
  NoteToCoach: undefined;
  Privacy: undefined;
  Terms: undefined;
};

export type TabParamList = {
  Home: undefined;
  Counter: undefined;
  Stats: undefined;
  Coach: undefined;
  Settings: undefined;
};
