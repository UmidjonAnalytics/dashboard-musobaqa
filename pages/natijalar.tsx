import type { GetServerSideProps } from "next";
import { uz } from "@/lib/uz";
import { getUserFromRequest, PublicUser } from "@/lib/getUser";
import { getCurrentPhase, Phase } from "@/lib/phase";
import {
  getLeaderboard,
  winnersFromBoard,
  LeaderboardRow,
  Winner,
  PRIZE_PLACES,
} from "@/lib/voting";
import WinnerBanner from "@/lib/WinnerBanner";
import { Header, Page } from "@/lib/ui";
import Board from "@/lib/Board";

type Props = {
  user: PublicUser | null;
  phase: Phase;
  forced: boolean;
  rows: LeaderboardRow[];
  winners: Winner[];
};

// One leaderboard for the whole competition, whatever tool each entry was
// built with. The top three places carry prizes and are marked.
// The vote count sits beside every score on purpose: a single 5.00 is
// plainly not the same achievement as a 4.60 from fifteen people.
export default function NatijalarPage({ user, phase, forced, rows, winners }: Props) {
  return (
    <>
      <Header phase={phase} forced={forced} loggedIn={!!user} eligible={!!user && user.eligible} />
      <Page>
        {phase === "after" ? (
          <div className="mb-12">
            <WinnerBanner winners={winners} />
          </div>
        ) : null}

        <h1 className="text-3xl font-extrabold tracking-tight text-ink">{uz.results.title}</h1>
        <p className="mt-1.5 text-ink/55">{uz.results.subtitle}</p>
        <p className="mt-4 text-sm font-semibold text-ink/45">
          {uz.results.countNote} &middot; {uz.works.anonymousNote}
        </p>

        <p className="mt-1 text-sm font-semibold text-ink/45">{uz.results.oneBoard}</p>

        <div className="mt-7 max-w-3xl">
          <Board rows={rows} prizePlaces={PRIZE_PLACES} />
        </div>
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

  const [phaseInfo, rows] = await Promise.all([getCurrentPhase(), getLeaderboard()]);

  // Worked out from the board already in hand, rather than fetched again.
  const winners = phaseInfo.phase === "after" ? winnersFromBoard(rows) : [];

  return {
    props: {
      user: user,
      phase: phaseInfo.phase,
      forced: phaseInfo.forced,
      rows: rows,
      winners: winners,
    },
  };
};
