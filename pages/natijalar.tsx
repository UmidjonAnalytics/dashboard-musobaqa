import type { GetServerSideProps } from "next";
import { uz } from "@/lib/uz";
import { getUserFromRequest, PublicUser } from "@/lib/getUser";
import { getCurrentPhase, Phase } from "@/lib/phase";
import {
  boardFor,
  getLeaderboard,
  winnersForSeason,
  LeaderboardRow,
  Winner,
  PRIZE_PLACES,
} from "@/lib/voting";
import WinnerBanner from "@/lib/WinnerBanner";
import { isRunning } from "@/lib/competitions";
import { seasonFromQuery } from "@/lib/seasons";
import { Header, Page, PlatformBadge } from "@/lib/ui";
import Board from "@/lib/Board";

type Props = {
  user: PublicUser | null;
  phase: Phase;
  forced: boolean;
  seasonId: number;
  splitByPlatform: boolean;
  rows: LeaderboardRow[];
  winners: Winner[];
};

// The running competition has one leaderboard for every tool, with the top
// three places marked. The 2nd (/natijalar?m=2) ranked Excel and Power BI
// separately, with one winner each, and is shown the same way here.
// The vote count sits beside every score on purpose: a single 5.00 is
// plainly not the same achievement as a 4.60 from fifteen people.
export default function NatijalarPage({
  user,
  phase,
  forced,
  seasonId,
  splitByPlatform,
  rows,
  winners,
}: Props) {
  const running = isRunning(seasonId);

  return (
    <>
      <Header
        phase={phase}
        forced={forced}
        loggedIn={!!user}
        eligible={!!user && user.eligible}
        seasonId={seasonId}
      />
      <Page>
        {!running || phase === "after" ? (
          <div className="mb-12">
            <WinnerBanner
              winners={winners}
              seasonId={seasonId}
              subtitle={splitByPlatform ? uz.past.winnersSplit : undefined}
              hideResultsLink
            />
          </div>
        ) : null}

        <h1 className="text-3xl font-extrabold tracking-tight text-ink">{uz.results.title}</h1>
        <p className="mt-1.5 text-ink/55">{running ? uz.results.subtitle : uz.past.resultsSubtitle}</p>
        <p className="mt-4 text-sm font-semibold text-ink/45">
          {uz.results.countNote}
          {running ? " \u00b7 " + uz.works.anonymousNote : null}
        </p>

        {splitByPlatform ? (
          <div className="mt-7 grid gap-6 lg:grid-cols-2 lg:items-start">
            <Board
              rows={boardFor(rows, "excel")}
              prizePlaces={1}
              heading={<PlatformBadge competition="excel" />}
            />
            <Board
              rows={boardFor(rows, "powerbi")}
              prizePlaces={1}
              heading={<PlatformBadge competition="powerbi" />}
            />
          </div>
        ) : (
          <>
            <p className="mt-1 text-sm font-semibold text-ink/45">{uz.results.oneBoard}</p>
            <div className="mt-7 max-w-3xl">
              <Board rows={rows} prizePlaces={PRIZE_PLACES} />
            </div>
          </>
        )}
      </Page>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async function (ctx) {
  let user: PublicUser | null = null;
  try {
    user = await getUserFromRequest(ctx);
  } catch (err) {
    console.error("natijalar user lookup failed:", err);
  }

  const season = seasonFromQuery(ctx.query.m);
  const [phaseInfo, rows] = await Promise.all([getCurrentPhase(), getLeaderboard(season)]);

  // Worked out from the board already in hand, rather than fetched again.
  const winners = 
    !isRunning(season.id) || phaseInfo.phase === "after" ? winnersForSeason(season, rows) : [];

  return {
    props: {
      user: user,
      phase: phaseInfo.phase,
      forced: phaseInfo.forced,
      seasonId: season.id,
      splitByPlatform: season.splitByPlatform,
      rows: rows,
      winners: winners,
    },
  };
};
