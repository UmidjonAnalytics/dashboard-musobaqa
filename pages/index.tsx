import type { GetServerSideProps } from "next";
import Link from "next/link";
import { getUserFromRequest, PublicUser } from "@/lib/getUser";
import { getCurrentPhase, Phase } from "@/lib/phase";
import { seasonById } from "@/lib/seasons";
import { listAllWorks } from "@/lib/works";
import { uz } from "@/lib/uz";
import { FIRST_COMPETITION_URL, homeOf } from "@/lib/competitions";
import { ChessBoard, Emblem, MiniDashboard, MotherAndBaby, PhaseChip } from "@/lib/ui";

type Props = {
  user: PublicUser | null;
  phase: Phase;
  forced: boolean;
  motherCount: number;
  chessCount: number;
};

// The front door: the competitions side by side, each in its own design,
// newest first. On a phone that puts the running one on top.
export default function ChoosePage({ user, phase, forced, motherCount, chessCount }: Props) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4">
          <p className="text-lg font-extrabold tracking-tight text-ink">{uz.siteTitle}</p>
          {user ? (
            <p className="flex items-center gap-4 text-sm font-semibold text-ink/65">
              <span>{user.username ? "@" + user.username : user.firstName}</span>
              <a href="/api/auth-logout" className="hover:text-ink">
                {uz.nav.logout}
              </a>
            </p>
          ) : (
            <Link
              href="/kirish"
              className="rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate1"
            >
              {uz.nav.login}
            </Link>
          )}
        </div>
      </header>

      <h1 className="px-6 py-8 text-center text-3xl font-black tracking-tight text-ink sm:text-4xl">
        {uz.choose.title}
      </h1>

      <main className="grid flex-1 lg:grid-cols-3">
        <section data-theme="shaxmat" className="flex bg-ink">
          <Link
            href={homeOf(3)}
            className="group flex w-full flex-col items-center px-6 py-12 text-center sm:px-10"
          >
            <ChessBoard className="w-64 transition duration-300 group-hover:-translate-y-1 sm:w-72" />
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Emblem seasonId={3} />
              <span className="text-sm font-bold text-light">{uz.seasons[3].name}</span>
              <PhaseChip phase={phase} forced={forced} />
            </div>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-white">
              {uz.seasons[3].short}
            </h2>
            <p className="mt-2 text-sm font-bold text-light">{uz.seasons[3].period}</p>
            <p className="mt-4 max-w-md leading-relaxed text-white/75">{uz.seasons[3].about}</p>
            <p className="mb-8 mt-5 text-sm font-bold text-white/75">
              {chessCount} {uz.choose.works} &middot; {uz.prizes.list.length} {uz.choose.prizes}
            </p>
            <span className="mt-auto rounded-xl bg-light px-7 py-3.5 font-bold text-ink transition group-hover:bg-white">
              {uz.choose.enter}
            </span>
          </Link>
        </section>

        <section data-theme="ona-bola" className="flex bg-mist">
          <Link
            href={homeOf(2)}
            className="group flex w-full flex-col items-center px-6 py-12 text-center sm:px-10"
          >
            <MotherAndBaby className="w-64 transition duration-300 group-hover:-translate-y-1 sm:w-72" />
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Emblem seasonId={2} />
              <span className="text-sm font-bold text-accent">{uz.seasons[2].name}</span>
              <span className="rounded-full bg-light px-3 py-1 text-xs font-bold text-ink">
                {uz.choose.finished}
              </span>
            </div>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-ink">
              {uz.seasons[2].short}
            </h2>
            <p className="mt-2 text-sm font-bold text-accent">{uz.seasons[2].period}</p>
            <p className="mt-4 max-w-md leading-relaxed text-ink/75">{uz.seasons[2].about}</p>
            <p className="mb-8 mt-5 text-sm font-bold text-ink/75">
              {motherCount} {uz.choose.works} &middot; 2 {uz.choose.winners}
            </p>
            <span className="mt-auto rounded-xl bg-accent px-7 py-3.5 font-bold text-white transition group-hover:bg-accentDark">
              {uz.choose.enter}
            </span>
          </Link>
        </section>

        {/* The 1st competition lives on its own older site, which has no link
            back here, so it opens in a new tab. */}
        <section data-theme="biznes" className="flex bg-ink">
          <a
            href={FIRST_COMPETITION_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex w-full flex-col items-center px-6 py-12 text-center sm:px-10"
          >
            <MiniDashboard className="w-64 transition duration-300 group-hover:-translate-y-1 sm:w-72" />
            <div className="mt-8 flex h-8 flex-wrap items-center justify-center gap-3">
              <span className="text-sm font-bold text-light">{uz.choose.first.name}</span>
              <span className="rounded-full bg-slate1 px-3 py-1 text-xs font-bold text-light">
                {uz.choose.finished}
              </span>
            </div>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-white">
              {uz.choose.first.short}
            </h2>
            <p className="mt-2 text-sm font-bold text-light">{uz.choose.first.period}</p>
            <p className="mt-4 max-w-md leading-relaxed text-white/75">{uz.choose.first.about}</p>
            <p className="mb-8 mt-5 text-sm font-bold text-white/75">{uz.choose.first.newTab}</p>
            <span className="mt-auto rounded-xl bg-accentDark px-7 py-3.5 font-bold text-white transition group-hover:bg-accent">
              {uz.choose.first.enter}
            </span>
          </a>
        </section>
      </main>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async function (ctx) {
  let user: PublicUser | null = null;
  try {
    user = await getUserFromRequest(ctx);
  } catch (err) {
    console.error("front page user lookup failed:", err);
  }

  const [phaseInfo, mother, chess] = await Promise.all([
    getCurrentPhase(),
    listAllWorks(seasonById(2)!),
    listAllWorks(seasonById(3)!),
  ]);

  return {
    props: {
      user: user,
      phase: phaseInfo.phase,
      forced: phaseInfo.forced,
      motherCount: mother.length,
      chessCount: chess.length,
    },
  };
};
