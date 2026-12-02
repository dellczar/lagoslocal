// Shapes of the rows the UI reads. Mirrors supabase/migrations (CLAUDE.md Section 6).

export type Neighbourhood = {
  id: string;
  name: string;
  slug: string;
};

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
};

export type PostType = "update" | "deal" | "new_item" | "event" | "reel";

export type Post = {
  id: string;
  business_id: string;
  type: PostType;
  caption: string;
  tags: string[];
  neighbourhood_id: string;
  expires_at: string | null;
  created_at: string;
};

/** A post joined with its business and neighbourhood, ready for a feed card. */
export type FeedPost = Post & {
  business: Pick<Business, "slug" | "name" | "whatsapp_number">;
  neighbourhood: Pick<Neighbourhood, "name" | "slug">;
};
