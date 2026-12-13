import Link from "next/link";
import { uz } from "./uz";
import { isRunning, pathFor, RUNNING_ID } from "./competitions";
import { PlatformBadge, Piece, Heart } from "./ui";
import type { Winner } from "./voting";

// Shown once voting has closed. Deliberately loud -- this is the moment the
// competition has been building towards, and it should not look like just
// another row in a table.
//
// The same banner announces the winners of a finished competition. The
// December prizes do not apply there, so they are left out.
export default function WinnerBanner({
  winners,
  subtitle,
  seasonId = RUNNING_ID,
  hideResultsLink,
}: {
  winners: Winner[];
  subtitle?: string;
  seasonId?: number;
  hideResultsLink?: boolean;
}) {
  if (winners.length === 0) {
    return (
      <div className="rounded-2xl border border-line bg-white p-10 text-center">
        <p className="text-ink/55">{uz.winner.none}</p>
      </div>
    );
  }

  return (
    <section>
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">
          {uz.winner.congrats}
        </p>
        <h2 className="mt-2 text-4xl font-black tracking-tight text-ink">{uz.winner.title}</h2>
        <p className="mx-auto mt-2.5 max-w-xl text-ink/55">{subtitle || uz.winner.subtitle}</p>
      </div>

      <div
        className={
          "mt-8 grid gap-6 " +
          (winners.length === 2 ? "mx-auto max-w-3xl md:grid-cols-2" : "md:grid-cols-3")
        }
      >
        {winners.map(function (w) {
          return <WinnerCard key={w.submissionId} winner={w} chess={isRunning(seasonId)} />;
        })}
      </div>

      {hideResultsLink ? null : (
        <div className="mt-7 text-center">
          <Link
            href={pathFor(seasonId, "/natijalar")}
            className="text-sm font-bold text-accent underline underline-offset-4"
          >
            {uz.winner.allResults}
          </Link>
        </div>
      )}
    </section>
  );
}

// Gold, silver, bronze. First place is the loudest of the three.
const PLACE_STYLE: Record<number, { card: string; blob: string; badge: string }> = {
  1: {
    card: "border-amber-300 from-amber-50 shadow-[0_4px_20px_rgba(180,83,9,0.10)]",
    blob: "bg-amber-200/40",
    badge: "bg-amber-500",
  },
  2: {
    card: "border-slate-300 from-slate-50 shadow-[0_4px_20px_rgba(16,19,25,0.06)]",
    blob: "bg-slate-200/50",
    badge: "bg-slate-500",
  },
  3: {
    card: "border-orange-300 from-orange-50 shadow-[0_4px_20px_rgba(154,52,18,0.08)]",
    blob: "bg-orange-200/40",
    badge: "bg-orange-700",
  },
};

function WinnerCard({ winner, chess }: { winner: Winner; chess: boolean }) {
  const style = PLACE_STYLE[winner.place] || PLACE_STYLE[3];
  const prize = chess ? uz.prizes.list[winner.place - 1] : null;

  return (
    <div
      className={
        "relative flex flex-col overflow-hidden rounded-2xl border-2 bg-gradient-to-br via-white to-white p-7 " +
        style.card
      }
    >
      <div className={"absolute -right-8 -top-8 h-28 w-28 rounded-full " + style.blob} />

      <div className="relative flex flex-wrap items-center gap-3">
        <span
          className={
            "inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-black tracking-wide text-white " +
            style.badge
          }
        >
          {chess ? (
            <Piece
              kind={winner.place === 1 ? "K" : winner.place === 2 ? "Q" : "R"}
              className="text-sm"
            />
          ) : (
            <Heart className="h-3 w-3" />
          )}
          {winner.place}
          {uz.winner.place}
        </span>
        <PlatformBadge competition={winner.competition} />
      </div>

      <h3 className="relative mt-5 text-2xl font-black leading-tight tracking-tight text-ink">
        {winner.title}
      </h3>

      <div className="relative mt-5 flex items-end gap-6">
        <div>
          <p className="text-4xl font-black tabular-nums text-ink">{winner.rating.toFixed(2)}</p>
          <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-ink/40">
            {uz.winner.score}
          </p>
        </div>
        <p className="pb-1.5 text-sm font-semibold text-ink/50">
          {winner.votesCount} {uz.winner.votes}
        </p>
      </div>

      {prize ? (
        <p className="relative mt-5 text-sm leading-relaxed text-ink/65">
          <span className="font-bold text-ink">{uz.winner.prize}: </span>
          {prize}
        </p>
      ) : null}

      <div className="flex-1" />

      <Link
        href={"/ish?id=" + winner.submissionId}
        className="relative mt-6 inline-block self-start rounded-xl bg-ink px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate1"
      >
        {uz.winner.viewWork}
      </Link>
    </div>
  );
}
