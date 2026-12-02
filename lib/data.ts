import { cacheLife } from "next/cache";
import seed from "@/supabase/seed-data.json";
import { publicClient } from "@/lib/supabase/public";
import type { Business, BusinessCard, FeedPost, HomeSections, Neighbourhood, PostType } from "@/lib/types";

// Public directory reads. Uses Supabase when configured, otherwise the same sample
// data that supabase/seed.sql loads, so the app runs before any keys exist.

const RESTAURANT = "Restaurant";
const NIGHTLIFE = "Nightlife";

const BUSINESS_COLS =
  "id, slug, name, category, neighbourhood_id, address, whatsapp_number, verified, price_level, hours, rating_avg, rating_count, cover_video_url";
const POST_COLS =
  "id, business_id, type, caption, tags, neighbourhood_id, expires_at, starts_at, created_at, business:businesses(slug, name, whatsapp_number), neighbourhood:neighbourhoods(name, slug), post_media(url, kind, position)";

type PostRow = Omit<FeedPost, "media"> & { post_media: { url: string; kind: "image" | "video"; position: number }[] };

/** Keep the first image or video of each post as `media`. */
function withMedia(rows: PostRow[]): FeedPost[] {
  return rows.map(({ post_media, ...post }) => {
    const first = [...post_media].sort((a, b) => a.position - b.position)[0];
    return { ...post, media: first ? { url: first.url, kind: first.kind } : null };
  });
}

export async function getNeighbourhoods(): Promise<Neighbourhood[]> {
  "use cache";
  cacheLife("hours");
  const db = publicClient();
  if (!db) return sampleNeighbourhoods();
  const { data, error } = await db.from("neighbourhoods").select("id, name, slug").order("sort_order");
  if (error) throw error;
  return data;
}

/** All home page sections. Neighbourhood filtering arrives in Phase 2. */
export async function getHomeSections(): Promise<HomeSections> {
  "use cache";
  cacheLife("minutes");
  const asOf = Date.now();
  const db = publicClient();
  if (!db) return sampleHome(asOf);

  const nowIso = new Date(asOf).toISOString();
  const ranked = (category: string, limit: number) =>
    db
      .from("businesses")
      .select(`${BUSINESS_COLS}, neighbourhood:neighbourhoods(name, slug)`)
      .eq("category", category)
      .order("rating_avg", { ascending: false, nullsFirst: false })
      .order("rating_count", { ascending: false })
      .limit(limit)
      .overrideTypes<BusinessCard[], { merge: false }>();

  const [featured, whatsNew, events, topRestaurants, nightSpots] = await Promise.all([
    db.from("posts").select(POST_COLS).eq("type", "reel").order("created_at", { ascending: false }).limit(5)
      .overrideTypes<PostRow[], { merge: false }>(),
    db.from("posts").select(POST_COLS).in("type", ["update", "deal", "new_item"])
      .or(`expires_at.is.null,expires_at.gt.${nowIso}`)
      .order("created_at", { ascending: false }).limit(8)
      .overrideTypes<PostRow[], { merge: false }>(),
    db.from("posts").select(POST_COLS).eq("type", "event").gt("starts_at", nowIso)
      .order("starts_at", { ascending: true }).limit(8)
      .overrideTypes<PostRow[], { merge: false }>(),
    ranked(RESTAURANT, 5),
    ranked(NIGHTLIFE, 8),
  ]);

  for (const r of [featured, whatsNew, events, topRestaurants, nightSpots]) if (r.error) throw r.error;
  return {
    featured: withMedia(featured.data!),
    whatsNew: withMedia(whatsNew.data!),
    events: withMedia(events.data!),
    topRestaurants: topRestaurants.data!,
    nightSpots: nightSpots.data!,
    asOf,
  };
}

// ---- offline sample data (mirrors supabase/seed.sql) ------------------------

function sampleNeighbourhoods(): Neighbourhood[] {
  return seed.neighbourhoods.map((n) => ({ id: n.slug, name: n.name, slug: n.slug }));
}

function sampleBusinesses(): BusinessCard[] {
  const hoods = new Map(seed.neighbourhoods.map((n) => [n.slug, n]));
  return seed.businesses.map((b): BusinessCard => {
    const n = hoods.get(b.hood)!;
    const business: Business = {
      id: b.slug,
      slug: b.slug,
      name: b.name,
      category: b.category,
      neighbourhood_id: b.hood,
      address: null,
      whatsapp_number: b.whatsapp,
      verified: b.verified,
      price_level: b.price_level,
      hours: b.hours,
      rating_avg: b.rating,
      rating_count: b.rating_count,
      cover_video_url: b.video ?? null,
    };
    return { ...business, neighbourhood: { name: n.name, slug: n.slug } };
  });
}

function samplePosts(now: number): FeedPost[] {
  const at = (hoursFromNow: number) => new Date(now + hoursFromNow * 3_600_000).toISOString();
  // Lagos is UTC+1 all year (no daylight saving)
  const lagosDayAt = (daysAhead: number, hhmm: string) => {
    const lagos = new Date(now + 3_600_000);
    const [h, m] = hhmm.split(":").map(Number) as [number, number];
    return new Date(Date.UTC(lagos.getUTCFullYear(), lagos.getUTCMonth(), lagos.getUTCDate() + daysAhead, h - 1, m)).toISOString();
  };
  const hoods = new Map(seed.neighbourhoods.map((n) => [n.slug, n]));
  const businesses = new Map(seed.businesses.map((b) => [b.slug, b]));
  return seed.posts.map((p, i) => {
    const b = businesses.get(p.business)!;
    const n = hoods.get(b.hood)!;
    const extra = p as { expires_in_hours?: number; starts_in_days?: number; starts_time?: string };
    return {
      id: `sample-${i}`,
      business_id: b.slug,
      type: p.type as PostType,
      caption: p.caption,
      tags: p.tags,
      neighbourhood_id: n.slug,
      expires_at: extra.expires_in_hours != null ? at(extra.expires_in_hours) : null,
      starts_at: extra.starts_in_days != null ? lagosDayAt(extra.starts_in_days, extra.starts_time ?? "19:00") : null,
      created_at: at(-p.hours_ago),
      business: { slug: b.slug, name: b.name, whatsapp_number: b.whatsapp },
      neighbourhood: { name: n.name, slug: n.slug },
      media: b.video ? { url: b.video, kind: "video" as const } : null,
    };
  });
}

function sampleHome(asOf: number): HomeSections {
  const posts = samplePosts(asOf);
  const businesses = sampleBusinesses();
  const nowIso = new Date(asOf).toISOString();
  const newestFirst = (a: FeedPost, b: FeedPost) => b.created_at.localeCompare(a.created_at);
  const ranked = (category: string, limit: number) =>
    businesses
      .filter((b) => b.category === category)
      .sort((a, b) => (b.rating_avg ?? 0) - (a.rating_avg ?? 0) || b.rating_count - a.rating_count)
      .slice(0, limit);

  return {
    featured: posts.filter((p) => p.type === "reel").sort(newestFirst).slice(0, 5),
    whatsNew: posts
      .filter((p) => ["update", "deal", "new_item"].includes(p.type))
      .filter((p) => !p.expires_at || p.expires_at > nowIso)
      .sort(newestFirst)
      .slice(0, 8),
    events: posts
      .filter((p) => p.type === "event" && p.starts_at && p.starts_at > nowIso)
      .sort((a, b) => a.starts_at!.localeCompare(b.starts_at!))
      .slice(0, 8),
    topRestaurants: ranked(RESTAURANT, 5),
    nightSpots: ranked(NIGHTLIFE, 8),
    asOf,
  };
}
