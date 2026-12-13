// ============================================================================
// HOW EACH COMPETITION LOOKS AND WHERE IT LIVES
// ============================================================================
// Plain values only, so this file is safe to use in the browser. The dates
// of each competition are in lib/seasons.ts, the wording in lib/uz.ts (the
// "seasons" block), and the colours in styles/globals.css, under the theme
// name given here.
// ============================================================================

export type ThemeName = "home" | "biznes" | "ona-bola" | "shaxmat";

export const RUNNING_ID = 3;

// The 1st competition (spring 2026) has its own, older site. The front page
// only links to it; nothing of it is stored here.
export const FIRST_COMPETITION_URL = "https://umidjonanalytics.github.io/Dashboard-Competition/";

export const COMPETITION_PAGES: Record<number, { theme: ThemeName; home: string }> = {
  2: { theme: "ona-bola", home: "/ona-bola" },
  3: { theme: "shaxmat", home: "/shaxmat" },
};

export function isRunning(seasonId: number): boolean {
  return seasonId === RUNNING_ID;
}

export function homeOf(seasonId: number): string {
  return COMPETITION_PAGES[seasonId] ? COMPETITION_PAGES[seasonId].home : "/";
}

// "/ishlar" for the running competition, "/ishlar?m=2" for an earlier one.
export function pathFor(seasonId: number, path: string): string {
  return isRunning(seasonId) ? path : path + "?m=" + seasonId;
}
