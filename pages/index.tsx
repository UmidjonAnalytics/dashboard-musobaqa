import type { GetServerSideProps } from "next";
import Link from "next/link";
import { getUserFromRequest, PublicUser } from "@/lib/getUser";
import { getCurrentPhase, Phase } from "@/lib/phase";
import { listAllWorks, PublicWork } from "@/lib/works";
import { getWinners, Winner } from "@/lib/voting";
import WinnerBanner from "@/lib/WinnerBanner";
import { uz } from "@/lib/uz";
import { Header, Page, Card, ChessBoard, Piece } from "@/lib/ui";
import WorkCard from "@/lib/WorkCard";

type Props = {
  user: PublicUser | null;
  phase: Phase;
  forced: boolean;
  worksCount: number;
  recent: PublicWork[];
  winners: Winner[];
};

// The numbers of the running competition and of the one before it. Kept as
// plain numbers here so that this page does not pull server code into the
// browser; they mirror lib/seasons.ts.
const CURRENT_SEASON_ID = 3;
const PREVIOUS_SEASON_ID = 2;

export default function HomePage({
  user,
  phase,
  forced,
  worksCount,
  recent,
  winners,
}: Props) {
  const phaseText =
    phase === "before"
      ? uz.phase.before
      : phase === "upload"
        ? uz.phase.uploadOpen
        : phase === "voting"
          ? uz.phase.votingOpen
          : uz.phase.after;

  return (
    <>
      <Header
        phase={phase}
        forced={forced}
        loggedIn={!!user}
        eligible={!!user && user.eligible}
      />

      {/* Hero -- the dark side of the board, with a real opening on it */}
      <div className="bg-ink">
        <div className="mx-auto flex max-w-5xl items-center gap-12 px-6 py-16">
          <div className="min-w-0 flex-1">
            <p className="mb-3">
              <span className="rounded-lg bg-light px-2.5 py-1 text-xs font-black text-ink">
                {uz.seasons[CURRENT_SEASON_ID].name}
              </span>
            </p>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-light">
              {uz.tagline}
            </p>
            <p className="mt-2 text-sm font-bold text-white/45">{uz.dates}</p>
            <h1 className="mt-3 text-5xl font-black leading-[1.05] tracking-tight text-white">
              {uz.siteTitle}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/60">{phaseText}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/malumot"
                className="rounded-xl bg-light px-6 py-3 font-bold text-ink transition hover:bg-white"
              >
                {uz.data.title}
              </Link>
              <Link
                href="/ishlar"
                className="rounded-xl border border-white/25 px-6 py-3 font-bold text-white/80 transition hover:border-light hover:text-white"
              >
                {uz.works.title}
              </Link>
              {user && user.eligible && phase === "upload" ? (
                <Link
                  href="/yuklash"
                  className="rounded-xl bg-accent px-6 py-3 font-bold text-white transition hover:bg-accentDark"
                >
                  {uz.upload.title}
                </Link>
              ) : null}
              {!user ? (
                <Link
                  href="/kirish"
                  className="rounded-xl border border-white/25 px-6 py-3 font-bold text-white/80 transition hover:border-light hover:text-white"
                >
                  {uz.nav.login}
                </Link>
              ) : null}
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-2 gap-4">
              <Stat label={uz.works.title} value={worksCount} piece="P" />
              <Stat label={uz.prizes.title} value={uz.prizes.list.length} piece="K" />
            </div>
          </div>

          <ChessBoard className="hidden w-[22rem] shrink-0 lg:grid" />
        </div>
      </div>

      <Page>
        {phase === "after" ? (
          <div className="mb-12">
            <WinnerBanner winners={winners} />
          </div>
        ) : null}

        <div className="mb-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Card className="p-6">
            <h2 className="text-xl font-extrabold tracking-tight text-ink">{uz.prizes.title}</h2>
            <p className="mt-1 text-sm text-ink/55">{uz.prizes.subtitle}</p>
            <ol className="mt-5 space-y-3">
              {uz.prizes.list.map(function (prize, i) {
                return (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className={
                        "grid h-9 w-9 shrink-0 place-items-center rounded-lg text-2xl text-white " +
                        (i === 0 ? "bg-amber-500" : i === 1 ? "bg-slate-500" : "bg-orange-700")
                      }
                    >
                      <Piece kind={i === 0 ? "K" : i === 1 ? "Q" : "R"} />
                    </span>
                    <span className="pt-1 text-sm leading-relaxed text-ink/75">
                      <span className="font-bold text-ink">
                        {i + 1}
                        {uz.winner.place}:{" "}
                      </span>
                      {prize}
                    </span>
                  </li>
                );
              })}
            </ol>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-extrabold tracking-tight text-ink">{uz.schedule.title}</h2>
            <dl className="mt-5 space-y-3">
              {uz.schedule.rows.map(function (row) {
                return (
                  <div key={row[0]}>
                    <dt className="text-xs font-bold uppercase tracking-wider text-ink/40">
                      {row[0]}
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-ink/75">{row[1]}</dd>
                  </div>
                );
              })}
            </dl>
            <p className="mt-4 text-xs text-ink/40">{uz.schedule.note}</p>
          </Card>
        </div>

        {user ? (
          <Card className="p-6">
            <p className="font-bold text-ink">
              {uz.home.welcomeBack}, {user.username ? "@" + user.username : user.firstName}
            </p>
            <p className={"mt-1.5 text-sm " + (user.eligible ? "text-ink/55" : "text-warn")}>
              {user.eligible ? uz.home.eligible : uz.home.notEligible}
            </p>
            {phase === "after" ? (
              <Link
                href="/fikrlar"
                className="mt-5 inline-block rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white transition hover:bg-accentDark"
              >
                {uz.nav.feedback}
              </Link>
            ) : null}
          </Card>
        ) : (
          <Card className="p-6">
            <p className="font-bold text-ink">{uz.home.notLoggedIn}</p>
            <p className="mt-1.5 text-sm text-ink/55">{uz.home.loginHint}</p>
          </Card>
        )}

        <Card className="mt-5 flex flex-wrap items-center justify-between gap-4 p-6">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-ink/40">
              {uz.archive.homeTitle} &middot; {uz.seasons[PREVIOUS_SEASON_ID].period}
            </p>
            <p className="mt-1.5 font-bold text-ink">
              {uz.seasons[PREVIOUS_SEASON_ID].name}: {uz.seasons[PREVIOUS_SEASON_ID].title}
            </p>
          </div>
          <Link
            href={"/arxiv?m=" + PREVIOUS_SEASON_ID}
            className="shrink-0 rounded-xl border border-line bg-white px-5 py-2.5 text-sm font-bold text-ink/70 transition hover:border-accent hover:text-ink"
          >
            {uz.archive.open}
          </Link>
        </Card>

        {recent.length > 0 ? (
          <div className="mt-10">
            <div className="flex items-end justify-between">
              <h2 className="text-xl font-extrabold tracking-tight text-ink">{uz.works.title}</h2>
              <Link href="/ishlar" className="text-sm font-semibold text-accent hover:underline">
                {uz.works.open}
              </Link>
            </div>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {recent.map(function (w) {
                return <WorkCard key={w.id} work={w} />;
              })}
            </div>
          </div>
        ) : null}
      </Page>
    </>
  );
}

function Stat({ label, value, piece }: { label: string; value: number; piece: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-6 py-5">
      <Piece kind={piece} className="absolute -bottom-2 right-3 text-6xl text-white/10" />
      <p className="text-4xl font-black tracking-tight text-white">{value}</p>
      <p className="mt-1 text-sm font-bold text-white/45">{label}</p>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async function (ctx) {
  let user: PublicUser | null = null;
  try {
    user = await getUserFromRequest(ctx);
  } catch (err) {
    console.error("home page user lookup failed:", err);
  }

  // Fetched together rather than one after another, so the page is not
  // waiting on three round trips in a row.
  const [phaseInfo, allWorks] = await Promise.all([getCurrentPhase(), listAllWorks()]);

  // Only looked up once voting has closed -- there is no winner before then.
  const winners = phaseInfo.phase === "after" ? await getWinners() : [];

  const recent = allWorks.slice(-3).reverse();

  return {
    props: {
      user: user,
      phase: phaseInfo.phase,
      forced: phaseInfo.forced,
      worksCount: allWorks.length,
      recent: recent,
      winners: winners,
    },
  };
};
