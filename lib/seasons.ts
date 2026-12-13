import { SEASON_START_UTC } from "./phase";

// ============================================================================
// COMPETITIONS ("seasons")
// ============================================================================
// Every competition the site has hosted. An entry belongs to a competition
// purely by WHEN it was created, so nothing in the database has to be
// labelled by hand:
//
//   2-musobaqa  September 2026  -- Excel and Power BI, ranked SEPARATELY
//   3-musobaqa  December 2026   -- chess data, any tool, ONE ranking
//
// The running competition is the last one in the list. The earlier ones are
// finished, but stay open to look at: entries, results and winners.
//
// To start a 4th competition: give the 3rd an endUtc, add a new line whose
// startUtc is that same instant, move SEASON_START_UTC in lib/phase.ts to it,
// add its name to the "seasons" block in lib/uz.ts, and give it an address and
// a theme in lib/competitions.ts.
// ============================================================================

export type Season = {
  id: number;
  startUtc: string | null; // null = from the very beginning
  endUtc: string | null; // null = still running
  // true: Excel and Power BI were two competitions, each with its own winner.
  // false: one ranking for every tool, prizes for the top three.
  splitByPlatform: boolean;
};

export const SEASONS: Season[] = [
  { id: 2, startUtc: null, endUtc: SEASON_START_UTC, splitByPlatform: true },
  { id: 3, startUtc: SEASON_START_UTC, endUtc: null, splitByPlatform: false },
];

export const CURRENT_SEASON: Season = SEASONS[SEASONS.length - 1];

export function seasonById(id: number): Season | null {
  for (const s of SEASONS) if (s.id === id) return s;
  return null;
}

// Which competition an entry belongs to, from its creation time.
export function seasonOf(createdAt: string | null | undefined): Season {
  const t = createdAt ? new Date(createdAt).getTime() : 0;
  for (const s of SEASONS) {
    const from = s.startUtc ? new Date(s.startUtc).getTime() : -Infinity;
    const to = s.endUtc ? new Date(s.endUtc).getTime() : Infinity;
    if (t >= from && t < to) return s;
  }
  return SEASONS[0];
}

// The competition a page was asked for with ?m=2. Anything missing or
// unknown means the running one.
export function seasonFromQuery(m: string | string[] | undefined): Season {
  const asked = typeof m === "string" ? seasonById(Number(m)) : null;
  return asked || CURRENT_SEASON;
}
