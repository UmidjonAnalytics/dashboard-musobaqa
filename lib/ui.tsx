import Link from "next/link";
import { uz } from "./uz";
import type { Phase } from "./phase";
import type { Competition } from "./uploadRules";

// Shared furniture so every page looks like part of the same site.

export function Header({
  phase,
  forced,
  loggedIn,
  eligible,
}: {
  phase: Phase;
  forced: boolean;
  loggedIn: boolean;
  eligible: boolean;
}) {
  return (
    <header className="bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-3 px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="chess-piece grid h-8 w-8 place-items-center rounded-lg bg-ink text-xl text-light">
            {"\u265E\uFE0E"}
          </span>
          <span className="text-lg font-extrabold tracking-tight text-ink">{uz.siteTitle}</span>
        </Link>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
          <Link href="/malumot" className="text-ink/60 transition hover:text-ink">
            {uz.nav.data}
          </Link>
          <Link href="/ishlar" className="text-ink/60 transition hover:text-ink">
            {uz.nav.works}
          </Link>
          {loggedIn && eligible && phase === "upload" ? (
            <Link href="/yuklash" className="text-ink/60 transition hover:text-ink">
              {uz.nav.upload}
            </Link>
          ) : null}
          {loggedIn && eligible && phase === "voting" ? (
            <Link href="/ovoz" className="text-ink/60 transition hover:text-ink">
              {uz.nav.vote}
            </Link>
          ) : null}
          {phase === "voting" || phase === "after" ? (
            <Link href="/natijalar" className="text-ink/60 transition hover:text-ink">
              {uz.nav.results}
            </Link>
          ) : null}
          <Link href="/arxiv" className="text-ink/60 transition hover:text-ink">
            {uz.nav.archive}
          </Link>
          {loggedIn ? (
            <Link href="/fikrlar" className="text-ink/60 transition hover:text-ink">
              {uz.nav.feedback}
            </Link>
          ) : null}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <PhaseChip phase={phase} forced={forced} />
          {loggedIn ? (
            <a href="/api/auth-logout" className="text-sm font-semibold text-ink/45 hover:text-ink">
              {uz.nav.logout}
            </a>
          ) : (
            <Link
              href="/kirish"
              className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accentDark"
            >
              {uz.nav.login}
            </Link>
          )}
        </div>
      </div>
      <div className="checker-strip" aria-hidden="true" />
    </header>
  );
}

// ---------------------------------------------------------------------------
// Chess decoration
// ---------------------------------------------------------------------------

// The pieces as text characters. The trailing \uFE0E asks for the plain
// drawn shape rather than an emoji.
const PIECES: Record<string, string> = {
  K: "\u265A\uFE0E",
  Q: "\u265B\uFE0E",
  R: "\u265C\uFE0E",
  B: "\u265D\uFE0E",
  N: "\u265E\uFE0E",
  P: "\u265F\uFE0E",
};

export function Piece({ kind, className }: { kind: string; className?: string }) {
  return (
    <span className={"chess-piece " + (className || "")} aria-hidden="true">
      {PIECES[kind] || ""}
    </span>
  );
}

// The Italian Game after 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 -- one of the most
// played openings in the competition's dataset. Capital letters are white
// pieces, small letters black, a dot is an empty square; top row is rank 8.
const BOARD_POSITION = [
  "r.bqk.nr",
  "pppp.ppp",
  "..n.....",
  "..b.p...",
  "..B.P...",
  ".....N..",
  "PPPP.PPP",
  "RNBQK..R",
];

// A decorative board. Purely for looks: screen readers skip it.
export function ChessBoard({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={
        "grid aspect-square grid-cols-8 overflow-hidden rounded-xl border-4 border-slate1 shadow-[0_18px_50px_rgba(0,0,0,0.45)] " +
        (className || "")
      }
    >
      {BOARD_POSITION.map(function (row, r) {
        return row.split("").map(function (cell, c) {
          const isLight = (r + c) % 2 === 0;
          const isWhitePiece = cell !== "." && cell === cell.toUpperCase();
          return (
            <span
              key={r + "-" + c}
              className={
                "chess-piece grid place-items-center text-[1.7rem] " +
                (isLight ? "bg-light " : "bg-dark ") +
                (isWhitePiece
                  ? "text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.55)]"
                  : "text-ink")
              }
            >
              {cell === "." ? "" : PIECES[cell.toUpperCase()]}
            </span>
          );
        });
      })}
    </div>
  );
}

export function PhaseChip({ phase, forced }: { phase: Phase; forced: boolean }) {
  const label =
    phase === "before"
      ? uz.phaseShort.before
      : phase === "upload"
        ? uz.phaseShort.upload
        : phase === "voting"
          ? uz.phaseShort.voting
          : uz.phaseShort.after;

  const tone =
    phase === "upload"
      ? "bg-emerald-100 text-emerald-800"
      : phase === "voting"
        ? "bg-accent/12 text-accent"
        : "bg-mist text-ink/55";

  return (
    <span className="flex items-center gap-2">
      <span className={"rounded-full px-3 py-1 text-xs font-bold " + tone}>{label}</span>
      {forced ? (
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-warn">
          {uz.phaseShort.testing}
        </span>
      ) : null}
    </span>
  );
}

export function Page({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-5xl px-6 py-10">{children}</div>;
}

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={
        "rounded-2xl border border-line bg-white shadow-[0_1px_3px_rgba(16,19,25,0.06)] " +
        (className || "")
      }
    >
      {children}
    </div>
  );
}

// A small corner marker showing which tool an entry was built with. It is
// information only -- every entry is ranked in the same competition.
export function PlatformBadge({
  competition,
  floating,
}: {
  competition: Competition;
  floating?: boolean;
}) {
  const tone =
    competition === "excel"
      ? "bg-emerald-600 text-white"
      : competition === "powerbi"
        ? "bg-amber-500 text-white"
        : "bg-slate-600 text-white";
  const label =
    competition === "excel" ? "Excel" : competition === "powerbi" ? "Power BI" : uz.platform.other;

  const base =
    "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold " + tone;

  const positioned = floating
    ? "absolute right-3 top-3 shadow-[0_2px_8px_rgba(16,19,25,0.25)] " + base
    : base;

  return (
    <span className={positioned}>
      <PlatformIcon competition={competition} />
      {label}
    </span>
  );
}

function PlatformIcon({ competition }: { competition: Competition }) {
  if (competition === "excel") {
    // A grid, for a spreadsheet.
    return (
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <rect x="0.5" y="0.5" width="11" height="11" rx="1.5" stroke="currentColor" />
        <path d="M0.5 4.5h11M0.5 7.5h11M4.5 0.5v11" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }
  if (competition === "other") {
    // Four tiles, for "any other tool".
    return (
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <rect x="0.5" y="0.5" width="4.5" height="4.5" rx="1" fill="currentColor" />
        <rect x="7" y="0.5" width="4.5" height="4.5" rx="1" fill="currentColor" />
        <rect x="0.5" y="7" width="4.5" height="4.5" rx="1" fill="currentColor" />
        <rect x="7" y="7" width="4.5" height="4.5" rx="1" fill="currentColor" />
      </svg>
    );
  }
  // Rising bars, for a report.
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <rect x="0.5" y="7" width="3" height="4.5" rx="0.5" fill="currentColor" />
      <rect x="4.5" y="4" width="3" height="7.5" rx="0.5" fill="currentColor" />
      <rect x="8.5" y="0.5" width="3" height="11" rx="0.5" fill="currentColor" />
    </svg>
  );
}

// The tile shown when an entry has no screenshot -- which is allowed for
// Power BI, where the live embed is the real showcase.
export function PlaceholderTile({
  competition,
  text,
}: {
  competition: Competition;
  text: string;
}) {
  const bg =
    competition === "powerbi"
      ? "bg-gradient-to-br from-amber-50 to-amber-100"
      : competition === "excel"
        ? "bg-gradient-to-br from-emerald-50 to-emerald-100"
        : "bg-gradient-to-br from-slate-50 to-slate-200";
  const icon =
    competition === "powerbi"
      ? "text-amber-600"
      : competition === "excel"
        ? "text-emerald-600"
        : "text-slate-500";
  const label =
    competition === "powerbi"
      ? "text-amber-700"
      : competition === "excel"
        ? "text-emerald-700"
        : "text-slate-600";

  return (
    <div className={"flex h-full flex-col items-center justify-center gap-2 " + bg}>
      <span className={icon}>
        <svg width="30" height="30" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <rect x="0.5" y="7" width="3" height="4.5" rx="0.5" fill="currentColor" />
          <rect x="4.5" y="4" width="3" height="7.5" rx="0.5" fill="currentColor" />
          <rect x="8.5" y="0.5" width="3" height="11" rx="0.5" fill="currentColor" />
        </svg>
      </span>
      <span className={"text-xs font-bold " + label}>{text}</span>
    </div>
  );
}

export function Empty({ text }: { text: string }) {
  return (
    <Card className="p-14 text-center">
      <p className="text-ink/45">{text}</p>
    </Card>
  );
}
