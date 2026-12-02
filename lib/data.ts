import { cacheLife } from "next/cache";
import seed from "@/supabase/seed-data.json";
import { publicClient } from "@/lib/supabase/public";
import type { Business, FeedPost, Neighbourhood, PostType } from "@/lib/types";

// Public directory reads. Uses Supabase when configured, otherwise the same sample
// data that supabase/seed.sql loads, so the app runs before any keys exist.

export async function getNeighbourhoods(): Promise<Neighbourhood[]> {
  "use cache";
  cacheLife("hours");
  const db = publicClient();
  if (!db) return sampleNeighbourhoods();
  const { data, error } = await db.from("neighbourhoods").select("id, name, slug").order("sort_order");
  if (error) throw error;
  return data;
}

export async function getBusinesses(): Promise<Business[]> {
  "use cache";
  cacheLife("minutes");
  const db = publicClient();
  if (!db) return sampleBusinesses();
  const { data, error } = await db
    .from("businesses")
    .select("id, slug, name, category, neighbourhood_id, address, whatsapp_number, verified, price_level")
    .order("name");
  if (error) throw error;
  return data;
}

/**
 * Latest posts, newest first, plus `asOf` (when they were read) for "2h ago" labels.
 * Feed tabs, paging and filters arrive in Phase 2.
 */
export async function getLatestPosts(limit = 10): Promise<{ posts: FeedPost[]; asOf: number }> {
  "use cache";
  cacheLife("minutes");
  const asOf = Date.now();
  const db = publicClient();
  if (!db) return { posts: samplePosts(asOf).slice(0, limit), asOf };
  const { data, error } = await db
    .from("posts")
    .select(
      "id, business_id, type, caption, tags, neighbourhood_id, expires_at, created_at, business:businesses(slug, name, whatsapp_number), neighbourhood:neighbourhoods(name, slug)",
    )
    .order("created_at", { ascending: false })
    .limit(limit)
    .overrideTypes<FeedPost[], { merge: false }>();
  if (error) throw error;
  return { posts: data, asOf };
}

// ---- offline sample data (mirrors supabase/seed.sql) ------------------------

function sampleNeighbourhoods(): Neighbourhood[] {
  return seed.neighbourhoods.map((n) => ({ id: n.slug, name: n.name, slug: n.slug }));
}

function sampleBusinesses(): Business[] {
  return seed.businesses.map((b) => ({
    id: b.slug,
    slug: b.slug,
    name: b.name,
    category: b.category,
    neighbourhood_id: b.hood,
    address: null,
    whatsapp_number: b.whatsapp,
    verified: b.verified,
    price_level: b.price_level,
  }));
}

function samplePosts(now: number): FeedPost[] {
  const hours = (h: number) => new Date(now - h * 3_600_000).toISOString();
  const hoods = new Map(seed.neighbourhoods.map((n) => [n.slug, n]));
  const businesses = new Map(seed.businesses.map((b) => [b.slug, b]));
  return seed.posts
    .map((p, i) => {
      const b = businesses.get(p.business)!;
      const n = hoods.get(b.hood)!;
      const expires = "expires_in_hours" in p ? hours(-(p.expires_in_hours as number)) : null;
      return {
        id: `sample-${i}`,
        business_id: b.slug,
        type: p.type as PostType,
        caption: p.caption,
        tags: p.tags,
        neighbourhood_id: n.slug,
        expires_at: expires,
        created_at: hours(p.hours_ago),
        business: { slug: b.slug, name: b.name, whatsapp_number: b.whatsapp },
        neighbourhood: { name: n.name, slug: n.slug },
      };
    })
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}
