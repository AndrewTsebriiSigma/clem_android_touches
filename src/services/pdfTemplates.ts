// HTML templates for PDF export. These are intentionally styled to look like an
// on-screen "screenshot" of the matching app screen (same colors, card shapes,
// orange gradient passport header, etc.) so the exported PDF matches the app.
import * as FileSystem from "expo-file-system/legacy";
import type { CareerStats, PlayerProfile } from "../types";

const FA_DARK = "#0D0D0D";
const FA_ORANGE = "#E84D1A";
const FA_ORANGE_DEEP = "#C43D10";
const FA_CARD = "#181818";
const FA_TEXT = "#F4F4F4";

/** Read a local image into a data URI so it renders inside the printed PDF. */
export async function loadPhotoDataUri(uri?: string): Promise<string | null> {
  if (!uri) return null;
  try {
    if (uri.startsWith("data:")) return uri;
    const base64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
    const ext = uri.split("?")[0].split(".").pop()?.toLowerCase();
    const mime = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
    return `data:${mime};base64,${base64}`;
  } catch {
    return null;
  }
}

function esc(v: unknown): string {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function footLabel(profile: PlayerProfile): string {
  return profile.activeFooter === "left"
    ? "Left Footer"
    : profile.activeFooter === "right"
      ? "Right Footer"
      : "Foot not set";
}

/** Shared document shell — dark FA-branded page that frames any content body. */
export function shell(title: string, body: string): string {
  return `<!DOCTYPE html><html><head><meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    html, body { margin: 0; padding: 0; background: ${FA_DARK}; }
    body { font-family: -apple-system, Helvetica, Arial, sans-serif; color: ${FA_TEXT}; padding: 24px; }
    .doc { max-width: 720px; margin: 0 auto; }
    .brand { display:flex; align-items:center; justify-content:space-between; border-bottom: 2px solid ${FA_ORANGE}; padding-bottom: 12px; margin-bottom: 18px; }
    .brand h1 { font-size: 26px; letter-spacing: .04em; text-transform: uppercase; margin: 0; font-weight: 900; }
    .brand h1 span { color: ${FA_ORANGE}; }
    .brand .fa { font-size: 11px; letter-spacing: .2em; text-transform: uppercase; color: rgba(255,255,255,.5); }
    .sub { color: rgba(255,255,255,.5); font-size: 12px; margin-bottom: 14px; }
    h2 { font-size: 16px; text-transform: uppercase; letter-spacing: .04em; color: ${FA_ORANGE}; margin: 20px 0 8px; }
    .row { display:flex; justify-content:space-between; padding: 8px 0; border-bottom: .5px solid rgba(255,255,255,.08); font-size: 14px; }
    .row .k { color: rgba(255,255,255,.55); text-transform: uppercase; font-size: 11px; letter-spacing: .05em; }
    .row .v { font-weight: 600; }
    .grid { display:grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 4px; }
    .grid3 { display:grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-top: 10px; }
    .card { background: ${FA_CARD}; border: .5px solid rgba(255,255,255,.1); border-radius: 12px; padding: 14px; }
    .card .label { font-size: 11px; color: rgba(255,255,255,.5); text-transform: uppercase; letter-spacing: .06em; }
    .card .value { font-size: 30px; font-weight: 900; color: ${FA_TEXT}; line-height: 1.1; }
    .card.accent .value { color: ${FA_ORANGE}; }
    .muted { color: rgba(255,255,255,.5); font-size: 12px; }
    .check { padding: 5px 0; font-size: 13px; }
    .check.done::before { content: "\\2611  "; color: ${FA_ORANGE}; }
    .check.todo::before { content: "\\2610  "; color: rgba(255,255,255,.4); }
    .foot { margin-top: 26px; border-top: .5px solid rgba(255,255,255,.1); padding-top: 12px; font-size: 10px; color: rgba(255,255,255,.4); text-transform: uppercase; letter-spacing: .14em; text-align:center; }
    p { line-height: 1.6; font-size: 13px; }

    /* Passport card — mirrors the in-app player passport */
    .pp { border-radius: 16px; overflow: hidden; border: 1px solid ${FA_ORANGE}; }
    .pp .head { display:flex; align-items:center; gap: 14px; padding: 18px; background: linear-gradient(135deg, ${FA_ORANGE}, ${FA_ORANGE_DEEP}); }
    .pp .photo { width: 74px; height: 74px; border-radius: 50%; border: 2px solid rgba(255,255,255,.7); background: rgba(255,255,255,.15); overflow: hidden; flex: 0 0 auto; display:flex; align-items:center; justify-content:center; }
    .pp .photo img { width: 100%; height: 100%; object-fit: cover; }
    .pp .photo .ph { color: rgba(255,255,255,.85); font-size: 26px; font-weight: 800; }
    .pp .who .tag { font-size: 8px; letter-spacing: .2em; text-transform: uppercase; color: rgba(255,255,255,.75); }
    .pp .who .name { font-size: 22px; font-weight: 900; text-transform: uppercase; color: #fff; line-height: 1.05; margin: 2px 0; }
    .pp .who .meta { font-size: 11px; color: rgba(255,255,255,.85); }
    .pp .who .badge { display:inline-flex; align-items:center; gap: 5px; margin-top: 7px; background: rgba(0,0,0,.18); border-radius: 20px; padding: 3px 9px; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; color: #fff; }
    .pp .body { background: ${FA_CARD}; padding: 6px 16px; }
    .pp .strip { background: rgba(0,0,0,.3); display:flex; justify-content:space-between; align-items:center; padding: 9px 16px; font-size: 10px; letter-spacing: .1em; text-transform: uppercase; color: rgba(255,255,255,.45); }
  </style></head>
  <body><div class="doc">
    <div class="brand"><h1>T&Oslash;<span>U</span>CHES</h1><div class="fa">Footballer Athletics&trade;</div></div>
    <div class="sub">${esc(title)}</div>
    ${body}
    <div class="foot">TOUCHES&trade; &middot; Footballer Athletics&trade; &middot; Founded by Coach Clem Murdock &middot; &copy; ${new Date().getFullYear()}</div>
  </div></body></html>`;
}

interface PassportArgs {
  profile: PlayerProfile;
  career: CareerStats;
  serial: string;
  photoDataUri?: string | null;
}

/** Full passport PDF that looks like the in-app passport card + stats. */
export function passportPdfHtml({ profile, career, serial, photoDataUri }: PassportArgs): string {
  const fl = footLabel(profile);
  const meta = [profile.club, profile.position, profile.country].filter(Boolean).map(esc).join(" &middot; ") || "Club &middot; Position";
  const initial = (profile.fullName || "P").trim().charAt(0).toUpperCase();
  const photo = photoDataUri
    ? `<img src="${photoDataUri}" />`
    : `<span class="ph">${esc(initial)}</span>`;

  const detailRows: [string, string][] = [
    ["Date of Birth", profile.dob || "—"],
    ["Place of Birth", profile.placeOfBirth || "—"],
    ["Country", profile.country || "—"],
    ["Club", profile.club || "—"],
    ["Team", profile.team || "—"],
    ["Position", profile.position || "—"],
    ["Favourite Team", profile.favouriteTeam || "—"],
    ["Favourite Player", profile.favouritePlayer || "—"],
    ["Instagram", profile.instagram || "—"],
    ["Level", profile.level || "—"],
    ["Division", profile.division || "—"],
  ];
  const rows = detailRows
    .map(([k, v]) => `<div class="row"><span class="k">${esc(k)}</span><span class="v">${esc(v)}</span></div>`)
    .join("");

  const card = `
    <div class="pp">
      <div class="head">
        <div class="photo">${photo}</div>
        <div class="who">
          <div class="tag">TOUCHES&trade; &middot; Footballer Athletics&trade;</div>
          <div class="name">${esc(profile.fullName || "Player Name")}</div>
          <div class="meta">${meta}</div>
          <div class="badge">&#9917; ${esc(fl)}</div>
        </div>
      </div>
      <div class="body">${rows}</div>
      <div class="strip"><span>TOUCHES&trade; Player Passport</span><span>${esc(serial)}</span></div>
    </div>`;

  const stats = `
    <div class="grid3">
      <div class="card accent"><div class="label">Lifetime Touches</div><div class="value">${career.tch}</div></div>
      <div class="card accent"><div class="label">Goals</div><div class="value">${career.gls}</div></div>
      <div class="card accent"><div class="label">Games</div><div class="value">${career.gms}</div></div>
    </div>`;

  const allStats: [string, keyof CareerStats][] = [
    ["Total Touches", "tch"],
    ["Goals Scored", "gls"],
    ["Total Games", "gms"],
    ["Shots on Target", "sht"],
    ["Tackles Made", "tkl"],
    ["Penalties", "pen"],
    ["Corner Kicks", "cor"],
    ["Headers", "hdr"],
    ["Throw-ins", "thr"],
    ["Free Kicks", "fk"],
    ["Years Playing", "yrs"],
    ["Hours Trained", "hrs"],
    ["Total Sessions", "ses"],
    ["Yellow Cards", "yc"],
  ];
  const statGrid = `<div class="grid">${allStats
    .map(([label, key]) => `<div class="card"><div class="label">${esc(label)}</div><div class="value">${career[key]}</div></div>`)
    .join("")}</div>`;

  return `${card}${stats}<h2>Career Stats</h2>${statGrid}`;
}
