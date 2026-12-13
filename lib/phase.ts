import { supabaseAdmin } from "./supabaseAdmin";

// ============================================================================
// COMPETITION DATES  --  December 2026, the chess dashboard competition
// ============================================================================
// Written as UTC instants. Tashkent is UTC+5, so 00:00 in Tashkent is 19:00
// UTC on the DAY BEFORE. To change a date, edit the Tashkent time in the
// comment and set the UTC value to match (subtract 5 hours).
//
//   uploads open   14.12.2026 00:00 Tashkent  ->  13.12.2026 19:00 UTC
//   uploads close  28.12.2026 00:00 Tashkent  ->  27.12.2026 19:00 UTC
//                  (so the last moment to upload is 27.12 at 23:59)
//   voting opens   28.12.2026 00:00 Tashkent  ->  27.12.2026 19:00 UTC
//                  (voting runs 28, 29 and 30 December)
//   voting closes  31.12.2026 00:00 Tashkent  ->  30.12.2026 19:00 UTC
//                  (so the last moment to vote is 30.12 at 23:59, and the
//                   winners appear on Thursday 31 December)
// ============================================================================

export const UPLOAD_OPENS_UTC = "2026-12-13T19:00:00Z";
export const UPLOAD_CLOSES_UTC = "2026-12-27T19:00:00Z";
export const VOTING_OPENS_UTC = "2026-12-27T19:00:00Z";
export const VOTING_CLOSES_UTC = "2026-12-30T19:00:00Z";

// ============================================================================
// SEASON
// ============================================================================
// The instant the running competition begins. Entries created before it
// belong to an earlier competition: they stay on view in their own section
// and are not listed, voted on or ranked with the running one. See
// lib/seasons.ts. It sits a little before uploads open so that entries made
// while testing with a forced phase show up too -- delete those test entries
// before the real start.
// The same instant is written in season-2026-12.sql; keep the two equal.
// ============================================================================

export const SEASON_START_UTC = "2026-12-01T00:00:00Z";

export function isCurrentSeason(createdAt: string | null | undefined): boolean {
  if (!createdAt) return false;
  return new Date(createdAt).getTime() >= new Date(SEASON_START_UTC).getTime();
}

export type Phase = "before" | "upload" | "voting" | "after";

// Works the phase out from the clock alone. There is no column anywhere
// that has to be remembered and switched over by hand.
export function phaseFromClock(now: Date): Phase {
  const t = now.getTime();
  if (t < new Date(UPLOAD_OPENS_UTC).getTime()) return "before";
  if (t < new Date(UPLOAD_CLOSES_UTC).getTime()) return "upload";
  if (t < new Date(VOTING_CLOSES_UTC).getTime()) return "voting";
  return "after";
}

// The real phase, unless a phase has been forced for testing.
// To force one, run this in the Supabase SQL editor:
//     update phase_settings set forced_phase = 'upload' where id = 1;
// To go back to the real dates:
//     update phase_settings set forced_phase = null where id = 1;
export async function getCurrentPhase(): Promise<{ phase: Phase; forced: boolean }> {
  const clockPhase = phaseFromClock(new Date());

  try {
    const admin = supabaseAdmin();
    const { data } = await admin
      .from("phase_settings")
      .select("forced_phase")
      .eq("id", 1)
      .maybeSingle();

    const forced = data && data.forced_phase ? (data.forced_phase as Phase) : null;
    if (forced) return { phase: forced, forced: true };
  } catch (err) {
    console.error("phase lookup failed, falling back to the clock:", err);
  }

  return { phase: clockPhase, forced: false };
}
