import type { NextApiRequest, NextApiResponse } from "next";
import { SESSION_COOKIE_NAME } from "@/lib/config";
import { verifySession } from "@/lib/session";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { getCurrentPhase, SEASON_START_UTC } from "@/lib/phase";
import {
  MAX_FILE_BYTES,
  MAX_IMAGES,
  MIN_IMAGES,
  isCompetition,
  isValidUuid,
  extractEmbedUrl,
  extractLinkUrl,
} from "@/lib/uploadRules";

type IncomingImage = {
  url: string;
  isMain: boolean;
};

// Records the submission once its files are already sitting in Storage.
// Only small pieces of text reach this endpoint, so it stays far under
// Vercel's 4.5 MB request limit.
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "method not allowed" });
    return;
  }

  try {
    const session = verifySession(req.cookies[SESSION_COOKIE_NAME]);
    if (!session) {
      res.status(401).json({ error: "not_logged_in" });
      return;
    }

    const admin = supabaseAdmin();
    const { data: user } = await admin
      .from("users")
      .select("telegram_id, manual_eligible, eligible_auto")
      .eq("telegram_id", session.telegramId)
      .maybeSingle();

    if (!user || (user.manual_eligible !== true && user.eligible_auto !== true)) {
      res.status(403).json({ error: "not_eligible" });
      return;
    }

    const { phase } = await getCurrentPhase();
    if (phase !== "upload") {
      res.status(403).json({ error: "not_upload_phase", phase: phase });
      return;
    }

    const body = req.body || {};
    const submissionId = body.submissionId;
    const competition = body.competition;
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const rawDescription = typeof body.description === "string" ? body.description.trim() : "";
    const description = rawDescription.length > 0 ? rawDescription : null;
    const filePath = typeof body.filePath === "string" ? body.filePath : "";
    const fileSize = Number(body.fileSize);
    const images: IncomingImage[] = Array.isArray(body.images) ? body.images : [];
    const rawEmbed = typeof body.embed === "string" ? body.embed : "";
    const rawLink = typeof body.link === "string" ? body.link.trim() : "";

    if (!isValidUuid(submissionId)) {
      res.status(400).json({ error: "bad_submission_id" });
      return;
    }
    if (!isCompetition(competition)) {
      res.status(400).json({ error: "bad_competition" });
      return;
    }
    if (title.length < 1 || title.length > 200) {
      res.status(400).json({ error: "bad_title" });
      return;
    }
    if (description !== null && description.length > 2000) {
      res.status(400).json({ error: "description_too_long" });
      return;
    }
    if (!Number.isFinite(fileSize) || fileSize <= 0 || fileSize > MAX_FILE_BYTES) {
      res.status(400).json({ error: "bad_file_size" });
      return;
    }
    // Power BI entries show a live embed, so screenshots are optional there.
    // Excel entries, and entries built with any other tool, have nothing
    // else to show, so at least one screenshot is required.
    let embedUrl: string | null = null;
    let linkUrl: string | null = null;

    if (competition === "powerbi") {
      embedUrl = extractEmbedUrl(rawEmbed);
      if (!embedUrl) {
        res.status(400).json({ error: "bad_embed" });
        return;
      }
      if (images.length > MAX_IMAGES) {
        res.status(400).json({ error: "bad_image_count" });
        return;
      }
    } else {
      if (images.length < MIN_IMAGES || images.length > MAX_IMAGES) {
        res.status(400).json({ error: "bad_image_count" });
        return;
      }
    }

    // The link is optional, and only "other" entries carry one. If something
    // was typed it has to be a real https address -- a broken link is
    // refused rather than silently dropped.
    if (competition === "other" && rawLink.length > 0) {
      linkUrl = extractLinkUrl(rawLink);
      if (!linkUrl) {
        res.status(400).json({ error: "bad_link" });
        return;
      }
    }

    // One entry per student in this competition, whatever tool it was built
    // with. Entries from earlier competitions do not count.
    const { data: existing } = await admin
      .from("submissions")
      .select("id")
      .eq("owner_telegram_id", session.telegramId)
      .gte("created_at", SEASON_START_UTC)
      .limit(1);

    if (existing && existing.length > 0) {
      res.status(409).json({ error: "already_submitted" });
      return;
    }

    let mainCount = 0;
    for (const img of images) {
      if (!img || typeof img.url !== "string" || img.url.length < 1 || img.url.length > 1000) {
        res.status(400).json({ error: "bad_image_url" });
        return;
      }
      if (img.isMain === true) mainCount = mainCount + 1;
    }
    // Exactly one main image -- unless there are no images at all, which
    // only Power BI entries with an embed are allowed to do.
    if (images.length > 0 && mainCount !== 1) {
      res.status(400).json({ error: "need_exactly_one_main" });
      return;
    }

    // The file path is rebuilt from trusted pieces and compared against what
    // the browser claims, so a tampered request cannot point the submission
    // at somebody else's file.
    const expectedPrefix = competition + "/" + submissionId + "/";
    if (filePath.indexOf(expectedPrefix) !== 0) {
      res.status(400).json({ error: "bad_file_path" });
      return;
    }

    // Insert the submission AND its images in a single transaction, by
    // calling a database function. This matters: the "1 to 4 images,
    // exactly one main" rule is a deferred constraint that is checked when
    // the transaction ends, so both inserts have to happen inside one.
    const { error: rpcError } = await admin.rpc("create_submission", {
      p_id: submissionId,
      p_competition: competition,
      p_owner: session.telegramId,
      p_title: title,
      p_description: description,
      p_file_path: filePath,
      p_file_size: Math.round(fileSize),
      p_images: images.map(function (img) {
        return { url: img.url, isMain: img.isMain === true };
      }),
      p_embed_url: embedUrl,
    });

    if (rpcError) {
      console.error("create_submission failed:", rpcError);
      const message = rpcError.message || "";

      if (rpcError.code === "23505" || message.indexOf("duplicate key") !== -1) {
        res.status(409).json({ error: "already_submitted" });
        return;
      }
      // The real reason is passed back so the page can show something
      // specific instead of a shrug.
      res.status(400).json({ error: "insert_failed", detail: message });
      return;
    }

    // The link is stored after the entry itself, because the database
    // function that creates an entry predates links. If this one small
    // update fails the entry still stands -- it only lacks its link.
    if (linkUrl) {
      const { error: linkError } = await admin
        .from("submissions")
        .update({ link_url: linkUrl })
        .eq("id", submissionId)
        .eq("owner_telegram_id", session.telegramId);
      if (linkError) console.error("saving link_url failed:", linkError);
    }

    res.status(200).json({ ok: true, submissionId: submissionId });
  } catch (err) {
    console.error("submit failed:", err);
    res.status(500).json({ error: "server_error" });
  }
}
