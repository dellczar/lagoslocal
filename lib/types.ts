// Shapes of the rows the UI reads. Mirrors supabase/migrations (CLAUDE.md Section 6).

export type Neighbourhood = {
  id: string;
  name: string;
  slug: string;
};

/** Opening hours as 24h "HH:MM" strings. A close time before the open time means after midnight. */
export type Hours = { open: string; close: string };

export type Business = {
  id: string;
  slug: string;
  name: string;
  category: string;
  neighbourhood_id: string;
  address: string | null;
  whatsapp_number: string | null;
  verified: boolean;
  price_level: number | null;
  hours: Hours | null;
  rating_avg: number | null;
  rating_count: number;
  /** Short looping cover video (sample clips link to Pexels until businesses upload their own). */
  cover_video_url: string | null;
};

/** A business joined with its neighbourhood, for list cards. */
export type BusinessCard = Business & { neighbourhood: Pick<Neighbourhood, "name" | "slug"> };

export type PostType = "update" | "deal" | "new_item" | "event" | "reel";

export type Post = {
  id: string;
  business_id: string;
  type: PostType;
  caption: string;
  tags: string[];
  neighbourhood_id: string;
  expires_at: string | null;
  starts_at: string | null;
  created_at: string;
};

/** A post joined with its business and neighbourhood, ready for a feed card. */
export type FeedPost = Post & {
  business: Pick<Business, "slug" | "name" | "whatsapp_number">;
  neighbourhood: Pick<Neighbourhood, "name" | "slug">;
  /** First video or image, when the business has uploaded one (Phase 3). */
  media?: { url: string; kind: "image" | "video"; poster?: string | null } | null;
};

/** Everything the home page shows, read in one go. */
export type HomeSections = {
  featured: FeedPost[];
  whatsNew: FeedPost[];
  events: FeedPost[];
  topRestaurants: BusinessCard[];
  nightSpots: BusinessCard[];
  asOf: number;
};
