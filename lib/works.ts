import { supabaseAdmin } from "./supabaseAdmin";
import type { Competition } from "./uploadRules";
import { SEASON_START_UTC, isCurrentSeason } from "./phase";

const WORK_COLUMNS =
  "id, competition, title, description, embed_url, link_url, created_at, submission_images(image_url, is_main, position)";

// What the public is allowed to see about a submission.
// owner_telegram_id is deliberately absent from this type and from every
// query below, so a student's identity cannot leak through a listing.
export type PublicWork = {
  id: string;
  competition: Competition;
  title: string;
  description: string | null;
  mainImage: string | null;
  images: string[];
  embedUrl: string | null;
  // A link to the live version, for entries built with another tool.
  linkUrl: string | null;
  // False for an entry from an earlier competition. Such an entry can still
  // be opened by its direct address, but it is not listed, voted on or ranked.
  isCurrent: boolean;
};

// Every entry of the current competition, whatever tool it was built with.
// Entries from earlier competitions are left out.
export async function listAllWorks(): Promise<PublicWork[]> {
  const admin = supabaseAdmin();

  const { data, error } = await admin
    .from("submissions")
    .select(WORK_COLUMNS)
    .gte("created_at", SEASON_START_UTC)
    .order("created_at", { ascending: true });

  if (error || !data) {
    console.error("listAllWorks failed:", error);
    return [];
  }

  return data.map(toPublicWork);
}

export async function getWork(id: string): Promise<PublicWork | null> {
  const admin = supabaseAdmin();

  const { data, error } = await admin
    .from("submissions")
    .select(WORK_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error || !data) return null;
  return toPublicWork(data);
}

type ImageRow = { image_url: string; is_main: boolean; position: number };

function toPublicWork(row: {
  id: string;
  competition: string;
  title: string;
  description: string | null;
  embed_url: string | null;
  link_url: string | null;
  created_at: string;
  submission_images: ImageRow[] | null;
}): PublicWork {
  const imgs = (row.submission_images || []).slice().sort(function (a, b) {
    return a.position - b.position;
  });

  const main = imgs.find(function (i) {
    return i.is_main;
  });

  return {
    id: row.id,
    competition: row.competition as Competition,
    title: row.title,
    description: row.description,
    mainImage: main ? main.image_url : imgs.length > 0 ? imgs[0].image_url : null,
    images: imgs.map(function (i) {
      return i.image_url;
    }),
    embedUrl: row.embed_url,
    linkUrl: row.link_url || null,
    isCurrent: isCurrentSeason(row.created_at),
  };
}
