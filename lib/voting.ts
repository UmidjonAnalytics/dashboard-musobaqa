import { supabaseAdmin } from "./supabaseAdmin";
import type { Competition } from "./uploadRules";
import type { PublicWork } from "./works";
import { CURRENT_SEASON, Season } from "./seasons";

export type VotableWork = PublicWork & {
  alreadyVoted: boolean;
  isOwn: boolean;
};

export type LeaderboardRow = {
  submissionId: string;
  title: string;
  competition: Competition;
  votesCount: number;
  rating: number | null;
};

// A small, stable hash. Used to give every voter their own shuffle of the
// submissions: the order is random-looking and differs from voter to voter,
// but stays the same for one voter across page loads, so nothing jumps
// around while they work through the list.
function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h = h ^ input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function shuffleForVoter<T extends { id: string }>(items: T[], voterId: number): T[] {
  return items
    .map(function (item) {
      return { item: item, key: hashString(voterId + ":" + item.id) };
    })
    .sort(function (a, b) {
      if (a.key === b.key) return a.item.id < b.item.id ? -1 : 1;
      return a.key - b.key;
    })
    .map(function (entry) {
      return entry.item;
    });
}

// Which submissions this voter has already rated.
export async function getVotedIds(voterTelegramId: number): Promise<string[]> {
  const admin = supabaseAdmin();
  const { data } = await admin
    .from("votes")
    .select("submission_id")
    .eq("voter_telegram_id", voterTelegramId);

  if (!data) return [];
  return data.map(function (row: { submission_id: string }) {
    return row.submission_id;
  });
}

// The ids of submissions this voter owns, so they can be marked and
// filtered out. Note this only ever asks "which are MINE" using the
// voter's own id -- it never reads anybody else's owner column.
export async function getOwnSubmissionIds(voterTelegramId: number): Promise<string[]> {
  const admin = supabaseAdmin();
  const { data } = await admin
    .from("submissions")
    .select("id")
    .eq("owner_telegram_id", voterTelegramId);

  if (!data) return [];
  return data.map(function (row: { id: string }) {
    return row.id;
  });
}

// The leaderboard of ONE competition, every tool together, best first. With
// no argument that is the running competition. For a competition that ranked
// Excel and Power BI separately, split the result with boardFor().
export async function getLeaderboard(season: Season = CURRENT_SEASON): Promise<LeaderboardRow[]> {
  const admin = supabaseAdmin();

  // The ratings view knows nothing about dates, so the ids of this
  // competition's entries are fetched alongside it and used as a filter.
  // Neither query reads an owner column.
  let idsQuery = admin.from("submissions").select("id");
  if (season.startUtc) idsQuery = idsQuery.gte("created_at", season.startUtc);
  if (season.endUtc) idsQuery = idsQuery.lt("created_at", season.endUtc);

  const [ratings, current] = await Promise.all([
    admin.from("submission_ratings").select("submission_id, competition, title, votes_count, rating"),
    idsQuery,
  ]);

  if (ratings.error || !ratings.data || current.error || !current.data) {
    console.error("leaderboard failed:", ratings.error || current.error);
    return [];
  }

  const currentIds = new Set<string>(
    current.data.map(function (row: { id: string }) {
      return row.id;
    })
  );

  const rows: LeaderboardRow[] = ratings.data
    .filter(function (r: { submission_id: string }) {
      return currentIds.has(r.submission_id);
    })
    .map(function (r: {
      submission_id: string;
      competition: string;
      title: string;
      votes_count: number | string;
      rating: number | string | null;
    }) {
      return {
        submissionId: r.submission_id,
        title: r.title,
        competition: r.competition as Competition,
        votesCount: Number(r.votes_count) || 0,
        rating: r.rating === null ? null : Number(r.rating),
      };
    });

  // Highest score first; a submission with no votes yet sinks to the
  // bottom rather than pretending to be a zero.
  rows.sort(function (a, b) {
    if (a.rating === null && b.rating === null) return b.votesCount - a.votesCount;
    if (a.rating === null) return 1;
    if (b.rating === null) return -1;
    if (b.rating !== a.rating) return b.rating - a.rating;
    return b.votesCount - a.votesCount;
  });

  return rows;
}

export const PRIZE_PLACES = 3;

export type Winner = {
  place: number; // 1, 2 or 3
  competition: Competition;
  submissionId: string;
  title: string;
  rating: number;
  votesCount: number;
};

// The top three entries, for the announcement once voting closes.
// An entry with no votes can never take a place: with no rating there is
// nothing to have won on. If two tie exactly, the one with MORE votes goes
// first, since that score is the better established of the two.
export function winnersFromBoard(rows: LeaderboardRow[]): Winner[] {
  // getLeaderboard already sorts by rating, then by vote count.
  return rows
    .filter(function (r) {
      return r.rating !== null && r.votesCount > 0;
    })
    .slice(0, PRIZE_PLACES)
    .map(function (r, index) {
      return {
        place: index + 1,
        competition: r.competition,
        submissionId: r.submissionId,
        title: r.title,
        rating: r.rating as number,
        votesCount: r.votesCount,
      };
    });
}

// One platform's part of a leaderboard, order kept.
export function boardFor(rows: LeaderboardRow[], competition: Competition): LeaderboardRow[] {
  return rows.filter(function (r) {
    return r.competition === competition;
  });
}

// The winners of a competition, by that competition's own rules: the top
// three overall, or -- where Excel and Power BI were ranked separately --
// the best entry of each.
export function winnersForSeason(season: Season, rows: LeaderboardRow[]): Winner[] {
  if (!season.splitByPlatform) return winnersFromBoard(rows);

  const winners: Winner[] = [];
  for (const competition of ["excel", "powerbi"] as Competition[]) {
    const top = winnersFromBoard(boardFor(rows, competition))[0];
    if (top) winners.push(top);
  }
  return winners;
}

export async function getWinners(): Promise<Winner[]> {
  return winnersFromBoard(await getLeaderboard());
}
