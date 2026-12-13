# Dashboard Musobaqasi

Dashboard musobaqasi sayti. December 2026 season: one competition on a real
chess dataset, 14-27 December, any tool (Excel, Power BI or anything else),
one shared ranking, prizes for places 1, 2 and 3.

## Before deploying the December season

1. Run `season-2026-12.sql` once in the Supabase SQL editor and read the
   small report it prints at the end. It deletes nothing.
2. Only then deploy this code. (The new code reads a `link_url` column that
   the script creates -- deployed first, the works list would come up empty.)
3. Test with a forced phase (see below), including one upload with
   "Boshqa dastur", then delete the test entries.

## Competitions on the site

| No. | Topic | When | Rules | Home page |
| --- | --- | --- | --- | --- |
| 1-musobaqa | business | spring 2026, ended 4 April | - | its own older site, linked from the front page (`FIRST_COMPETITION_URL` in `lib/competitions.ts`) |
| 2-musobaqa | mother and baby | 27 Aug - 13 Sep 2026 | Excel and Power BI ranked separately, one winner each | `/ona-bola` |
| 3-musobaqa | chess | 14 - 31 Dec 2026 | any tool, one ranking, prizes for places 1-3 | `/shaxmat` |

The front page `/` lets the visitor choose. Each competition has its own
design: colours and corners are in `styles/globals.css` (one block per
theme), addresses in `lib/competitions.ts`, wording in the `seasons` block of
`lib/uz.ts`, dates in `lib/seasons.ts`.

An entry belongs to a competition by the time it was created, so the two
never mix. `/ishlar`, `/natijalar` and `/fikrlar` show the running
competition; add `?m=2` for the 2nd one. Finished entries cannot be voted on.

## Fayllar ro'yxati (55 ta fayl)

Use this list to check your GitHub repo matches. Every filename is unique
and nothing is deeper than two folders, on purpose.

```
.env.example
.gitignore
README.md
season-2026-12.sql
next-env.d.ts
next.config.js
package-lock.json
package.json
postcss.config.js
tailwind.config.js
tsconfig.json

lib/Board.tsx
lib/competitions.ts
lib/config.ts
lib/eligibility.ts
lib/feedback.ts
lib/getUser.ts
lib/loginFlow.ts
lib/phase.ts
lib/seasons.ts
lib/session.ts
lib/supabaseAdmin.ts
lib/telegramApi.ts
lib/ui.tsx
lib/VoteForm.tsx
lib/WinnerBanner.tsx
lib/WorkCard.tsx
lib/uploadClient.ts
lib/uploadRules.ts
lib/uz.ts
lib/voting.ts
lib/works.ts

pages/_app.tsx
pages/index.tsx
pages/fikrlar.tsx
pages/ish.tsx
pages/ishlar.tsx
pages/malumot.tsx
pages/kirish.tsx
pages/natijalar.tsx
pages/ona-bola.tsx
pages/ovoz.tsx
pages/shaxmat.tsx
pages/yuklash.tsx

pages/api/auth-logout.ts
pages/api/auth-poll.ts
pages/api/auth-start.ts
pages/api/download.ts
pages/api/health.ts
pages/api/submit.ts
pages/api/telegram.ts
pages/api/upload-url.ts
pages/api/vote.ts

styles/globals.css

public/shaxmat-2026.zip
```

## Addresses

| Address | What it is |
| --- | --- |
| `/` | Choose a competition |
| `/shaxmat` | Home of the chess competition |
| `/ona-bola` | Home of the mother-and-baby competition |
| `/kirish` | Log in with Telegram |
| `/api/health` | Diagnostic - open in a browser to check the deploy |
| `/malumot` | The dataset download, column guide, rules, prizes and dates |
| `/ishlar` | Gallery of the running competition (open to everyone) |
| `/ish?id=...` | One submission in detail |
| `/yuklash` | Upload a dashboard |
| `/ovoz` | Vote (voting phase only) |
| `/natijalar` | Live leaderboard, one ranking for every tool |
| `/fikrlar` | Feedback a student received on their own work (after voting) |
| `/api/telegram` | The bot's webhook |

## One competition, any tool

The upload form asks which tool the dashboard was built with. That choice
only decides what the form asks for -- every entry is ranked together.

| Tool | File | Screenshots | Extra |
| --- | --- | --- | --- |
| Excel | .xlsx .xlsm .xls | 1 to 4, required | - |
| Power BI | .pbix | optional | embed code, required |
| Other | .pdf .zip .twbx .pptx .xlsx .xlsm .pbix | 1 to 4, required | https link, optional |

Each student may submit one entry in total.

Power BI entries carry an embed link from the Power BI service, shown live
on the entry's page. Only addresses on powerbi.com are accepted -- both the
app and a database CHECK constraint refuse anything else, so nobody can put
an unrelated page inside an iframe on the site. The link on an "other" entry
is never embedded: it is shown as a button that opens in a new tab.

## The dataset

`public/shaxmat-2026.zip` holds 12,201 tournament games from 1 January to
30 November 2026. Every game has at least one player from FIDE's December
2026 top 100 men or top 40 women (standard rating). Tables: `oyinlar` (games),
`oyinchi_oyinlari` (one row per listed player per game) and `top_oyinchilar`,
in one Excel workbook and as CSV, with Uzbek column names, values and guide. Games come from the Lichess broadcast database
(database.lichess.org, CC BY-SA 4.0 -- the attribution on the dataset page
and in the ZIP must stay). To swap the dataset, replace that one file and
edit the `data` block in `lib/uz.ts`.

## Prizes

Places 1, 2 and 3 are shown on the home page, the results page and the
winner cards. The wording is the `prizes.list` block in `lib/uz.ts`.

## Competition schedule

| Stage | Tashkent time |
| --- | --- |
| Uploads open | 14.12.2026 00:00 |
| Uploads close | 27.12.2026 23:59 |
| Voting | 28, 29, 30 December |
| Voting closes | 30.12.2026 23:59 |
| Winners shown | Thursday 31.12.2026 |

## Changing the competition dates

The dates live at the top of `lib/phase.ts`, written as UTC. Tashkent is
UTC+5, so 00:00 in Tashkent is 19:00 UTC on the previous day.

To force a phase while testing, run this in the Supabase SQL editor:

    update phase_settings set forced_phase = 'upload' where id = 1;

and to go back to the real dates:

    update phase_settings set forced_phase = null where id = 1;

## Changing the Uzbek wording

Every word shown on the site lives in `lib/uz.ts`. Edit that one file.

## Environment variables (set these in Vercel)

See `.env.example` for the list. Note that the two names starting with
`NEXT_PUBLIC_` are baked in when the site is built, so after changing
either of them you must redeploy for the change to take effect.
