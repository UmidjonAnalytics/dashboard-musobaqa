// ============================================================================
// HOW EACH COMPETITION LOOKS AND WHERE IT LIVES
// ============================================================================
// Plain values only, so this file is safe to use in the browser. The dates
// of each competition are in lib/seasons.ts, the wording in lib/uz.ts (the
// "seasons" block), and the colours in styles/globals.css, under the theme
// name given here.
// ============================================================================

export type ThemeName = "home" | "ona-bola" | "shaxmat";

export const RUNNING_ID = 3;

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
