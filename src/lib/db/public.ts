import "server-only";

import { unstable_cache } from "next/cache";

import { getRepository } from "@/lib/db";
import { buildSeedData } from "@/lib/seed-data";
import { normalizeSettings } from "@/lib/settings-defaults";
import type { AppSettings, Database } from "@/lib/types";

/**
 * Public pages must not go down because a remote database query failed.
 *
 * The workspace is the source of truth, but the storefront can always render a
 * complete, sensible site from the local seed snapshot. This keeps marketing
 * pages and the public flight search online during a Supabase timeout while the
 * admin area continues to require the live database.
 *
 * The snapshot is cached server-side (2 minutes, tag "public-db"): public
 * pages used to wait ~4s for a full 13-table Supabase load on every visit.
 * Admin writes to tours, hotels, visas, Hajj packages and settings bust the
 * tag, so storefront edits still appear immediately.
 */
const loadPublicSnapshot = unstable_cache(
  async (): Promise<Database> => getRepository().getPublicSnapshot(),
  ["public-snapshot"],
  { revalidate: 120, tags: ["public-db"] },
);

export async function getPublicDatabase(): Promise<Database> {
  try {
    return await loadPublicSnapshot();
  } catch {
    return buildSeedData();
  }
}

export async function getPublicSettings(): Promise<AppSettings> {
  try {
    const snapshot = await loadPublicSnapshot();
    return normalizeSettings(snapshot.settings);
  } catch {
    return normalizeSettings(buildSeedData().settings);
  }
}
