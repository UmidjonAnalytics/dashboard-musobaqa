import type { GetServerSideProps } from "next";
import Link from "next/link";
import { uz } from "@/lib/uz";
import { getUserFromRequest, PublicUser } from "@/lib/getUser";
import { getCurrentPhase, Phase } from "@/lib/phase";
import { seasonById } from "@/lib/seasons";
import { pathFor } from "@/lib/competitions";
import { listAllWorks, PublicWork } from "@/lib/works";
import { getLeaderboard, winnersForSeason, Winner } from "@/lib/voting";
import WinnerBanner from "@/lib/WinnerBanner";
import WorkCard from "@/lib/WorkCard";
import { Header, Page, MotherAndBaby } from "@/lib/ui";

const SEASON_ID = 2;

type Props = {
  user: PublicUser | null;
  phase: Phase;
  forced: boolean;
  seasonId: number; // tells the site which design to use
  works: PublicWork[];
  winners: Winner[];
};

// The home page of the 2nd competition, on mother and baby health. It is
// finished, so this is a showcase: who won, and what everybody made.
export default function OnaBolaPage({ user, phase, forced, works, winners }: Props) {
  const season = uz.seasons[SEASON_ID];

  return (
    <>
      <Header
        phase={phase}
        forced={forced}
        loggedIn={!!user}
        eligible={!!user && user.eligible}
        seasonId={SEASON_ID}
      />

      <div className="mx-auto flex max-w-5xl flex-col-reverse items-center gap-10 px-6 pb-4 pt-12 lg:flex-row lg:gap-14">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-accent">
            {season.name} &middot; {season.period}
          </p>
          <h1 className="mt-3 text-4xl font-black leading-[1.1] tracking-tight text-ink sm:text-5xl">
            {season.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75">{season.about}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={pathFor(SEASON_ID, "/ishlar")}
              className="rounded-xl bg-accent px-6 py-3 font-bold text-white transition hover:bg-accentDark"
            >
              {uz.past.seeWorks}
            </Link>
            <Link
              href={pathFor(SEASON_ID, "/natijalar")}
              className="rounded-xl border-2 border-line bg-white px-6 py-3 font-bold text-ink transition hover:border-accent"
            >
              {uz.past.seeResults}
            </Link>
          </div>
        </div>
        <MotherAndBaby className="w-64 shrink-0 sm:w-80 lg:w-[24rem]" />
      </div>

      <Page>
        <div className="mt-6">
          <WinnerBanner
            winners={winners}
            subtitle={uz.past.winnersSplit}
            seasonId={SEASON_ID}
          />
        </div>

        {works.length > 0 ? (
          <section className="mt-16">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink">
              {uz.past.allWorks} ({works.length})
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {works.map(function (w) {
                return <WorkCard key={w.id} work={w} />;
              })}
            </div>
          </section>
        ) : null}
      </Page>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async function (ctx) {
  let user: PublicUser | null = null;
  try {
    user = await getUserFromRequest(ctx);
  } catch (err) {
    console.error("ona-bola user lookup failed:", err);
  }

  const season = seasonById(SEASON_ID)!;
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
      seasonId: SEASON_ID,
      works: works,
      winners: winnersForSeason(season, rows),
    },
  };
};
