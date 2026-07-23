// Q&A copied from the v1 web app (shehroze_soccer_mobile Settings → FAQ).
export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: "What is Touches™?",
    a: "Touches™ is a player development tool designed to track match interactions, technical actions, and self-reflection metrics.",
  },
  { q: "Does Touches™ track my location?", a: "No. The app does not use GPS or location services." },
  { q: "Does the app record video or audio?", a: "No. Touches™ does not access the camera or microphone." },
  { q: "Where is my data stored?", a: "All data is stored locally on your device." },
  { q: "Is my data shared with third parties?", a: "No. Touches™ does not sell or distribute user data." },
  { q: "Can I export my session results?", a: "Yes. Users may generate PDFs and save reports to their device." },
  {
    q: "Can I delete my data?",
    a: "Yes. You may reset data directly within the app or submit a deletion request.",
  },
  {
    q: "Does Touches™ evaluate player ability?",
    a: "Touches™ provides structured tracking and reflection tools. It does not guarantee performance outcomes or selection decisions.",
  },
  { q: "Is Touches™ a scouting platform?", a: "No. The app is strictly an educational and tracking utility." },
  {
    q: "Why are permissions not required?",
    a: "Touches™ is designed to function without accessing sensitive device features.",
  },
  {
    q: "What happens if I reset data accidentally?",
    a: "Reset actions are permanent. The app displays confirmation warnings before deletion.",
  },
  {
    q: "Is Touches™ suitable for young players?",
    a: "Yes. The app may be used under parental or coach supervision.",
  },
  {
    q: "Who operates Touches™?",
    a: "Touches™ is operated by Footballer Athletics™, developed by Clem Murdock.",
  },
];
