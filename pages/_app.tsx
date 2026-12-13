import type { AppProps } from "next/app";
import Head from "next/head";
import { Nunito } from "next/font/google";
import "@/styles/globals.css";
import { uz } from "@/lib/uz";
import { COMPETITION_PAGES, RUNNING_ID } from "@/lib/competitions";

// The rounded typeface of the mother-and-baby theme. Downloaded when the
// site is built and served from our own address.
const round = Nunito({
  subsets: ["latin", "latin-ext"],
  variable: "--font-round",
  display: "swap",
});

// Pages that belong to no single competition.
const SHARED_PAGES = ["/", "/kirish", "/404", "/_error"];

// Puts every page in the design of the competition it is showing. A page
// says which one through a "seasonId" prop; the rest (upload, voting, the
// dataset) only exist for the running competition.
export default function App({ Component, pageProps, router }: AppProps) {
  const shared = SHARED_PAGES.indexOf(router.pathname) !== -1;
  const seasonId: number | null = shared ? null : pageProps.seasonId || RUNNING_ID;
  const theme = seasonId ? COMPETITION_PAGES[seasonId].theme : "home";
  const title = seasonId ? uz.seasons[seasonId].short + " \u2013 " + uz.siteTitle : uz.siteTitle;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={seasonId ? uz.seasons[seasonId].title : uz.choose.title} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div data-theme={theme} className={round.variable}>
        <div className="min-h-screen bg-mist text-ink">
          <Component {...pageProps} />
        </div>
      </div>
    </>
  );
}
