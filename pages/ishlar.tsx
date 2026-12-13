import type { GetServerSideProps } from "next";
import { uz } from "@/lib/uz";
import { getUserFromRequest, PublicUser } from "@/lib/getUser";
import { getCurrentPhase, Phase } from "@/lib/phase";
import { isRunning } from "@/lib/competitions";
import { seasonFromQuery } from "@/lib/seasons";
import { listAllWorks, PublicWork } from "@/lib/works";
import { Header, Page, Empty } from "@/lib/ui";
import WorkCard from "@/lib/WorkCard";

type Props = {
  user: PublicUser | null;
  phase: Phase;
  forced: boolean;
  seasonId: number;
  works: PublicWork[];
};

// The gallery. Open to everyone, no account needed, in every phase.
// Every entry of the competition together; the badge on each card says which
// tool the entry was built with. /ishlar?m=2 shows the 2nd competition.
export default function IshlarPage({ user, phase, forced, seasonId, works }: Props) {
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
        <h1 className="text-3xl font-extrabold tracking-tight text-ink">{uz.works.title}</h1>
        <p className="mt-1.5 text-ink/55">{running ? uz.works.subtitle : uz.past.worksSubtitle}</p>

        <p className="mt-6 text-sm font-semibold text-ink/45">
          {works.length} {uz.works.count}
          {running ? " \u00b7 " + uz.works.anonymousNote : null}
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
      </Page>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async function (ctx) {
  let user: PublicUser | null = null;
  try {
    user = await getUserFromRequest(ctx);
  } catch (err) {
    console.error("ishlar user lookup failed:", err);
  }

  const season = seasonFromQuery(ctx.query.m);
  const [phaseInfo, works] = await Promise.all([getCurrentPhase(), listAllWorks(season)]);

  return {
    props: {
      user: user,
      phase: phaseInfo.phase,
      forced: phaseInfo.forced,
      seasonId: season.id,
      works: works,
    },
  };
};
