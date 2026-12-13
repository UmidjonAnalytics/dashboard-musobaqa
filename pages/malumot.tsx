import type { GetServerSideProps } from "next";
import { uz } from "@/lib/uz";
import { getUserFromRequest, PublicUser } from "@/lib/getUser";
import { getCurrentPhase, Phase } from "@/lib/phase";
import { Header, Page, Card, Piece } from "@/lib/ui";

type Props = {
  user: PublicUser | null;
  phase: Phase;
  forced: boolean;
};

// The file students download. It lives in the "public" folder of the site,
// so replacing that one file replaces the dataset.
const DATASET_FILE = "/shaxmat-2026.zip";

// Everything a student needs before starting: the dataset, what each column
// means, the rules, the prizes and the dates. Open to everyone, no account
// needed. All of the wording comes from lib/uz.ts.
export default function MalumotPage({ user, phase, forced }: Props) {
  return (
    <>
      <Header phase={phase} forced={forced} loggedIn={!!user} eligible={!!user && user.eligible} />
      <Page>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink">{uz.data.title}</h1>
        <p className="mt-2 max-w-3xl leading-relaxed text-ink/60">{uz.data.intro}</p>

        <a
          href={DATASET_FILE}
          download
          className="mt-6 inline-block rounded-xl bg-accent px-6 py-3 font-bold text-white transition hover:bg-accentDark"
        >
          {uz.data.download}
        </a>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Card className="p-6">
            <h2 className="text-lg font-extrabold tracking-tight text-ink">{uz.data.filesTitle}</h2>
            <CodeList items={uz.data.files} />
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-extrabold tracking-tight text-ink">
              {uz.data.tablesTitle}
            </h2>
            <CodeList items={uz.data.tables} />
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-extrabold tracking-tight text-ink">{uz.data.linksTitle}</h2>
            <ul className="mt-4 space-y-2">
              {uz.data.links.map(function (link) {
                return (
                  <li key={link}>
                    <code className="text-sm font-bold text-ink">{link}</code>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">{uz.data.check}</p>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-extrabold tracking-tight text-ink">{uz.data.notesTitle}</h2>
            <BulletList items={uz.data.notes} />
          </Card>
        </div>

        <ColumnTable
          title={uz.data.glossaryTitle}
          firstColumn={uz.data.glossaryTerm}
          rows={uz.data.glossary}
        />
        <ColumnTable
          title={"oyinlar " + uz.data.columnsOf}
          rows={uz.data.columns.oyinlar}
          code
        />
        <ColumnTable
          title={"oyinchi_oyinlari " + uz.data.columnsOf}
          rows={uz.data.columns.oyinchi_oyinlari}
          code
        />
        <ColumnTable
          title={"top_oyinchilar " + uz.data.columnsOf}
          rows={uz.data.columns.top_oyinchilar}
          code
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Card className="p-6">
            <h2 className="text-lg font-extrabold tracking-tight text-ink">{uz.data.ideasTitle}</h2>
            <BulletList items={uz.data.ideas} />
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-extrabold tracking-tight text-ink">{uz.rules.title}</h2>
            <BulletList items={uz.rules.list} />
          </Card>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <Card className="p-6">
            <h2 className="text-lg font-extrabold tracking-tight text-ink">{uz.prizes.title}</h2>
            <ol className="mt-4 space-y-3">
              {uz.prizes.list.map(function (prize, i) {
                return (
                  <li key={i} className="flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-ink text-xl text-light">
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
            <h2 className="text-lg font-extrabold tracking-tight text-ink">{uz.schedule.title}</h2>
            <dl className="mt-4 space-y-2.5">
              {uz.schedule.rows.map(function (row) {
                return (
                  <div key={row[0]} className="flex flex-wrap gap-x-3 text-sm">
                    <dt className="w-40 shrink-0 font-bold text-ink">{row[0]}</dt>
                    <dd className="text-ink/65">{row[1]}</dd>
                  </div>
                );
              })}
            </dl>
            <p className="mt-4 text-xs text-ink/40">{uz.schedule.note}</p>
          </Card>
        </div>

        <p className="mt-10 text-sm text-ink/45">
          <span className="font-bold">{uz.data.sourceTitle}: </span>
          {uz.data.source}
        </p>
      </Page>
    </>
  );
}

// File and table names, each with a line of explanation.
function CodeList({ items }: { items: readonly (readonly string[])[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map(function (f) {
        return (
          <li key={f[0]}>
            <code className="rounded bg-mist px-1.5 py-0.5 text-sm font-bold text-ink">{f[0]}</code>
            <p className="mt-1 text-sm leading-relaxed text-ink/70">{f[1]}</p>
          </li>
        );
      })}
    </ul>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map(function (text, i) {
        return (
          <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink/70">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>{text}</span>
          </li>
        );
      })}
    </ul>
  );
}

function ColumnTable({
  title,
  firstColumn,
  rows,
  code,
}: {
  title: string;
  firstColumn?: string; // heading of the first column, default "Ustun"
  rows: readonly (readonly string[])[];
  code?: boolean; // the first column holds real column names
}) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-extrabold tracking-tight text-ink">{title}</h2>
      <Card className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs font-bold uppercase tracking-wider text-ink/40">
              <th className="px-5 py-3">{firstColumn || uz.data.colName}</th>
              <th className="px-5 py-3">{uz.data.colMeaning}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map(function (row) {
              return (
                <tr key={row[0]}>
                  <td className={
                      "px-5 py-3 align-top font-bold text-ink " + (code ? "font-mono text-xs" : "")
                    }>
                    {row[0]}
                  </td>
                  <td className="px-5 py-3 leading-relaxed text-ink/65">{row[1]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </section>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async function (ctx) {
  let user: PublicUser | null = null;
  try {
    user = await getUserFromRequest(ctx);
  } catch (err) {
    console.error("malumot user lookup failed:", err);
  }

  const phaseInfo = await getCurrentPhase();

  return {
    props: {
      user: user,
      phase: phaseInfo.phase,
      forced: phaseInfo.forced,
    },
  };
};
