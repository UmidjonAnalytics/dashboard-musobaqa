import type { GetServerSideProps } from "next";
import Link from "next/link";
import { uz } from "@/lib/uz";
import { getUserFromRequest, PublicUser } from "@/lib/getUser";
import { getCurrentPhase, Phase } from "@/lib/phase";
import { PAST_SEASONS, seasonById } from "@/lib/seasons";
import { listAllWorks, PublicWork } from "@/lib/works";
import {
  getLeaderboard,
  boardFor,
  winnersForSeason,
  LeaderboardRow,
  Winner,
  PRIZE_PLACES,
} from "@/lib/voting";
import WinnerBanner from "@/lib/WinnerBanner";
import Board from "@/lib/Board";
import WorkCard from "@/lib/WorkCard";
import { Header, Page, Card, Empty, PlatformBadge } from "@/lib/ui";

type Props = {
  user: PublicUser | null;
  phase: Phase;
  forced: boolean;
  seasonId: number;
  splitByPlatform: boolean;
  pastIds: number[];
  works: PublicWork[];
  rows: LeaderboardRow[];
  winners: Winner[];
};

// The archive: a finished competition, shown complete -- who won, the full
// results and every entry. Open to everyone, no account needed. Nothing here
// can be voted on or changed; it is a record of what happened.
//
// /arxiv shows the most recent finished competition, /arxiv?m=2 a given one.
export default function ArxivPage({
  user,
  phase,
  forced,
  seasonId,
  splitByPlatform,
  pastIds,
  works,
  rows,
  winners,
}: Props) {
  const season = uz.seasons[seasonId];

  return (
    <>
      <Header phase={phase} forced={forced} loggedIn={!!user} eligible={!!user && user.eligible} />
      <Page>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent">
          {uz.archive.title}
        </p>

        {pastIds.length > 1 ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {pastIds.map(function (id) {
              return (
                <Link
                  key={id}
                  href={"/arxiv?m=" + id}
                  className={
                    "rounded-xl border px-4 py-2 text-sm font-bold transition " +
                    (id === seasonId
                      ? "border-ink bg-ink text-white"
                      : "border-line bg-white text-ink/70 hover:border-accent")
                  }
                >
                  {uz.seasons[id] ? uz.seasons[id].name : id}
                </Link>
              );
            })}
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink">
            {season.name}: {season.title}
          </h1>
          <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-light">
            {uz.archive.finished}
          </span>
        </div>
        <p className="mt-1.5 font-semibold text-ink/50">{season.period}</p>
        <p className="mt-3 max-w-3xl leading-relaxed text-ink/60">{season.about}</p>

        <div className="mt-10">
          <WinnerBanner
            winners={winners}
            subtitle={splitByPlatform ? uz.archive.winnersSplit : uz.archive.winnersTop}
            showPrizes={false}
            hideResultsLink
          />
        </div>

        <h2 className="mt-14 text-2xl font-extrabold tracking-tight text-ink">
          {uz.archive.resultsTitle}
        </h2>
        <p className="mt-1.5 text-sm font-semibold text-ink/45">{uz.results.countNote}</p>

        {splitByPlatform ? (
          <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:items-start">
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
          <div className="mt-6 max-w-3xl">
            <Board rows={rows} prizePlaces={PRIZE_PLACES} />
          </div>
        )}

        <h2 className="mt-14 text-2xl font-extrabold tracking-tight text-ink">
          {uz.archive.worksTitle}
        </h2>
        <p className="mt-1.5 text-sm font-semibold text-ink/45">
          {works.length} {uz.works.count}
        </p>

        <div className="mt-5">
          {works.length === 0 ? (
            <Empty text={uz.works.empty} />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {works.map(function (w) {
                return <WorkCard key={w.id} work={w} />;
              })}
            </div>
          )}
        </div>

        <Card className="mt-14 flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink/40">
              {uz.archive.current}
            </p>
            <p className="mt-1.5 font-bold text-ink">{uz.tagline}</p>
          </div>
          <Link
            href="/"
            className="rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white transition hover:bg-accentDark"
          >
            {uz.nav.home}
          </Link>
        </Card>
      </Page>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async function (ctx) {
  let user: PublicUser | null = null;
  try {
    user = await getUserFromRequest(ctx);
  } catch (err) {
    console.error("arxiv user lookup failed:", err);
  }

  // Only finished competitions can be opened here; anything else falls back
  // to the most recent finished one.
  const asked = seasonById(Number(ctx.query.m));
  const season =
    asked &&
    PAST_SEASONS.some(function (s) {
      return s.id === asked.id;
    })
      ? asked
      : PAST_SEASONS[0];

  const [phaseInfo, works, rows] = await Promise.all([
    getCurrentPhase(),
    listAllWorks(season),
    getLeaderboard(season),
  ]);

  return {
    props: {
      user: user,
      phase: phaseInfo.phase,
      forced: phaseInfo.forced,
      seasonId: season.id,
      splitByPlatform: season.splitByPlatform,
      pastIds: PAST_SEASONS.map(function (s) {
        return s.id;
      }),
      works: works,
      rows: rows,
      winners: winnersForSeason(season, rows),
    },
  };
};
