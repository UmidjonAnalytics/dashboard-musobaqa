import Link from "next/link";
import { uz } from "./uz";
import { Card, PlatformBadge } from "./ui";
import type { LeaderboardRow } from "./voting";

// One ranked list of entries. Used by the live results page and by the
// archive of finished competitions, so the two always look the same.
// The vote count sits beside every score on purpose: a single 5.00 is
// plainly not the same achievement as a 4.60 from fifteen people.
export default function Board({
  rows,
  prizePlaces,
  heading,
}: {
  rows: LeaderboardRow[];
  // How many places at the top are marked as winning ones.
  prizePlaces: number;
  // Shown above the list, e.g. a platform badge.
  heading?: React.ReactNode;
}) {
  const maxVotes = rows.reduce(function (m, r) {
    return r.votesCount > m ? r.votesCount : m;
  }, 0);

  return (
    <section>
      <div className="mb-3 flex items-center gap-3">
        {heading}
        <span className="text-sm font-semibold text-ink/40">
          {rows.length} {uz.works.count}
        </span>
      </div>

      <Card className="overflow-hidden">
        {rows.length === 0 ? (
          <p className="px-6 py-12 text-center text-sm text-ink/45">{uz.results.empty}</p>
        ) : (
          <ul className="divide-y divide-line">
            {rows.map(function (row, index) {
              // A prize place needs a real score behind it.
              const prizePlace = index < prizePlaces && row.rating !== null && row.votesCount > 0;
              return (
                <li
                  key={row.submissionId}
                  className={
                    "flex items-center gap-4 px-5 py-4 " + (prizePlace ? "bg-amber-50/60" : "")
                  }
                >
                  <span
                    className={
                      "w-6 shrink-0 text-lg font-black tabular-nums " +
                      (prizePlace ? "text-amber-600" : "text-ink/25")
                    }
                    title={prizePlace ? uz.results.prizeZone : undefined}
                  >
                    {index + 1}
                  </span>

                  <div className="min-w-0 flex-1">
                    <Link
                      href={"/ish?id=" + row.submissionId}
                      className="block truncate font-bold text-ink hover:text-accent"
                    >
                      {row.title}
                    </Link>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <PlatformBadge competition={row.competition} />
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-mist">
                        <div
                          className="h-full rounded-full bg-accent/55"
                          style={{
                            width:
                              maxVotes > 0
                                ? Math.round((row.votesCount / maxVotes) * 100) + "%"
                                : "0%",
                          }}
                        />
                      </div>
                      <span className="text-xs font-bold tabular-nums text-ink/40">
                        {row.votesCount} {uz.results.votes.toLowerCase()}
                      </span>
                    </div>
                  </div>

                  <span className="shrink-0 text-right">
                    {row.rating === null ? (
                      <span className="text-xs font-semibold text-ink/30">
                        {uz.results.noVotes}
                      </span>
                    ) : (
                      <span className="text-xl font-black tabular-nums text-ink">
                        {row.rating.toFixed(2)}
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </section>
  );
}
