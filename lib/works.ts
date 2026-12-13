import { supabaseAdmin } from "./supabaseAdmin";
import type { Competition } from "./uploadRules";
import { CURRENT_SEASON, Season, seasonOf } from "./seasons";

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
  // Which competition the entry belongs to (2, 3, ...).
  seasonId: number;
  // False for an entry from a finished competition. Such an entry is shown
  // in the archive, with its results, but can no longer be voted on.
  isCurrent: boolean;
};

// Every entry of ONE competition, whatever tool it was built with. With no
// argument that is the running competition; pass a finished one to list the
// archive. The two never mix.
export async function listAllWorks(season: Season = CURRENT_SEASON): Promise<PublicWork[]> {
  const admin = supabaseAdmin();

  let query = admin.from("submissions").select(WORK_COLUMNS);
  if (season.startUtc) query = query.gte("created_at", season.startUtc);
  if (season.endUtc) query = query.lt("created_at", season.endUtc);

  const { data, error } = await query.order("created_at", { ascending: true });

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
    seasonId: seasonOf(row.created_at).id,
    isCurrent: seasonOf(row.created_at).id === CURRENT_SEASON.id,
  };
}
