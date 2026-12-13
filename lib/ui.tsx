import Link from "next/link";
import { uz } from "./uz";
import { RUNNING_ID, homeOf, isRunning, pathFor } from "./competitions";
import type { Phase } from "./phase";
import type { Competition } from "./uploadRules";

// Shared furniture so every page looks like part of the same site.

// The header of one competition. Its colours and corners come from the theme;
// the emblem, the trim and the menu are chosen here. A finished competition
// has no dataset, upload or voting, so its menu is shorter.
export function Header({
  phase,
  forced,
  loggedIn,
  eligible,
  seasonId = RUNNING_ID,
}: {
  phase: Phase;
  forced: boolean;
  loggedIn: boolean;
  eligible: boolean;
  seasonId?: number;
}) {
  const running = isRunning(seasonId);
  const item = "text-ink/65 transition hover:text-ink";

  return (
    <header>
      <div className="bg-ink">
        <div className="mx-auto max-w-5xl px-6 py-2">
          <Link href="/" className="text-xs font-bold text-white/75 transition hover:text-white">
            &larr; {uz.choose.all}
          </Link>
        </div>
      </div>
      <div className="bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-3 px-6 py-4">
          <Link href={homeOf(seasonId)} className="flex items-center gap-2.5">
            <Emblem seasonId={seasonId} />
            <span className="text-lg font-extrabold tracking-tight text-ink">
              {uz.seasons[seasonId].short}
            </span>
          </Link>

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
            {running ? (
              <Link href="/malumot" className={item}>
                {uz.nav.data}
              </Link>
            ) : null}
            <Link href={pathFor(seasonId, "/ishlar")} className={item}>
              {uz.nav.works}
            </Link>
            {running && loggedIn && eligible && phase === "upload" ? (
              <Link href="/yuklash" className={item}>
                {uz.nav.upload}
              </Link>
            ) : null}
            {running && loggedIn && eligible && phase === "voting" ? (
              <Link href="/ovoz" className={item}>
                {uz.nav.vote}
              </Link>
            ) : null}
            {!running || phase === "voting" || phase === "after" ? (
              <Link href={pathFor(seasonId, "/natijalar")} className={item}>
                {uz.nav.results}
              </Link>
            ) : null}
            {loggedIn && (!running || phase === "after") ? (
              <Link href={pathFor(seasonId, "/fikrlar")} className={item}>
                {uz.nav.feedback}
              </Link>
            ) : null}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            {running ? (
              <PhaseChip phase={phase} forced={forced} />
            ) : (
              <span className="rounded-full bg-light px-3 py-1 text-xs font-bold text-ink">
                {uz.choose.finished}
              </span>
            )}
            {loggedIn ? (
              <a href="/api/auth-logout" className="text-sm font-semibold text-ink/60 hover:text-ink">
                {uz.nav.logout}
              </a>
            ) : (
              <Link
                href={"/kirish?m=" + seasonId}
                className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accentDark"
              >
                {uz.nav.login}
              </Link>
            )}
          </div>
        </div>
      </div>
      <div className={running ? "checker-strip" : "scallop-strip"} aria-hidden="true" />
    </header>
  );
}

// The small sign of a competition: a knight, or a heart.
export function Emblem({ seasonId }: { seasonId: number }) {
  if (isRunning(seasonId)) {
    return (
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-xl text-light">
        <Piece kind="N" />
      </span>
    );
  }
  return (
    <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-white">
      <Heart className="h-4 w-4" />
    </span>
  );
}

// ---------------------------------------------------------------------------
// Business decoration
// ---------------------------------------------------------------------------

// A small sales dashboard, for the panel of the 1st competition.
export function MiniDashboard({ className }: { className?: string }) {
  const card = "rgb(var(--c-slate1))";
  const blue = "rgb(var(--c-accent))";
  const pale = "rgb(var(--c-light))";
  const green = "#34d399";
  const amber = "#fbbf24";
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <g fill={card}>
        <rect x="16" y="24" width="112" height="84" rx="16" />
        <rect x="144" y="24" width="112" height="84" rx="16" />
        <rect x="272" y="24" width="112" height="84" rx="16" />
        <rect x="16" y="124" width="240" height="252" rx="16" />
        <rect x="272" y="124" width="112" height="132" rx="16" />
        <rect x="272" y="272" width="112" height="104" rx="16" />
      </g>
      <g fill={pale} opacity="0.45">
        <rect x="32" y="42" width="48" height="8" rx="4" />
        <rect x="160" y="42" width="48" height="8" rx="4" />
        <rect x="288" y="42" width="48" height="8" rx="4" />
        <rect x="36" y="146" width="84" height="8" rx="4" />
      </g>
      <rect x="32" y="64" width="78" height="22" rx="6" fill={blue} />
      <rect x="160" y="64" width="62" height="22" rx="6" fill={green} />
      <rect x="288" y="64" width="70" height="22" rx="6" fill={amber} />
      <g fill={blue}>
        <rect x="40" y="290" width="26" height="62" rx="5" />
        <rect x="78" y="262" width="26" height="90" rx="5" />
        <rect x="116" y="274" width="26" height="78" rx="5" />
        <rect x="154" y="230" width="26" height="122" rx="5" />
        <rect x="192" y="196" width="26" height="156" rx="5" />
      </g>
      <path
        d="M53 262 91 232 129 244 167 200 205 170"
        fill="none"
        stroke={amber}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="none" strokeWidth="20">
        <circle cx="328" cy="190" r="34" stroke={pale} strokeOpacity="0.25" />
        <circle cx="328" cy="190" r="34" stroke={green} strokeDasharray="136 214" transform="rotate(-90 328 190)" />
      </g>
      <g strokeWidth="10" strokeLinecap="round">
        <path d="M292 300h72" stroke={blue} />
        <path d="M292 324h52" stroke={green} />
        <path d="M292 348h34" stroke={amber} />
      </g>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Mother-and-baby decoration
// ---------------------------------------------------------------------------

export function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 21S3 15.2 3 8.9A4.9 4.9 0 0 1 12 6.2 4.9 4.9 0 0 1 21 8.900C21 15.2 12 21 12 21Z" />
    </svg>
  );
}

// A mother holding a sleeping baby. Drawn in the theme's own colours;
// decoration only, so screen readers skip it.
export function MotherAndBaby({ className }: { className?: string }) {
  const skin = "#f3c3a5";
  const babySkin = "#f9d6c0";
  const ink = "rgb(var(--c-ink))";
  const accent = "rgb(var(--c-accent))";
  const accentDark = "rgb(var(--c-accent-dark))";
  const blue = "rgb(var(--c-dark))";
  const line = { fill: "none", strokeLinecap: "round" as const };

  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <circle cx="200" cy="200" r="190" fill="rgb(var(--c-light))" />
      <clipPath id="mb-round">
        <circle cx="200" cy="200" r="190" />
      </clipPath>
      <g clipPath="url(#mb-round)">
        {/* hair behind the head, with a bun */}
        <circle cx="238" cy="62" r="27" fill={ink} />
        <ellipse cx="208" cy="122" rx="62" ry="66" fill={ink} />
        {/* body */}
        <path d="M72 400C72 286 122 218 204 218s134 68 134 182Z" fill={accent} />
        {/* neck, leaning towards the baby */}
        <path d="M184 168h42v46c0 15-42 15-42 0Z" fill={skin} />
        {/* face, with closed eyes looking down */}
        <ellipse cx="196" cy="136" rx="45" ry="51" fill={skin} />
        <path d="M150 130c4-46 40-58 64-46 22 10 32 32 30 58-22-6-36-20-44-38-10 14-28 24-50 26Z" fill={ink} />
        <path d="M168 144q8 7 16 1M203 146q8 7 16 0" stroke={ink} strokeWidth="3.5" {...line} />
        <path d="M184 168q9 7 18 0" stroke={accentDark} strokeWidth="3.5" {...line} />
        {/* the bundle */}
        <g transform="rotate(-16 200 300)">
          <ellipse cx="208" cy="304" rx="104" ry="50" fill={blue} />
          <path d="M160 262q44 34 34 88M206 254q44 36 34 98" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="5" {...line} />
          <circle cx="126" cy="290" r="43" fill="#ffffff" />
          <circle cx="130" cy="293" r="32" fill={babySkin} />
          <path d="M114 294q6 5 12 0M136 294q6 5 12 0" stroke={ink} strokeWidth="3" {...line} />
          <path d="M126 307q5 4 10 0" stroke={accentDark} strokeWidth="3" {...line} />
          <path d="M128 262q8 5 2 11" stroke={ink} strokeWidth="3" {...line} />
        </g>
        {/* the arm around it */}
        <path d="M322 296C318 356 250 372 168 358" stroke={accentDark} strokeWidth="40" {...line} />
        <circle cx="160" cy="356" r="19" fill={skin} />
      </g>
      <g fill={accent}>
        <path d="M74 120s-20-13-20-27a11 11 0 0 1 20-6 11 11 0 0 1 20 6c0 14-20 27-20 27Z" />
        <path d="M330 150s-14-9-14-19a8 8 0 0 1 14-4 8 8 0 0 1 14 4c0 10-14 19-14 19Z" opacity="0.6" />
      </g>
    </svg>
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
