import { BookmarkIcon, CommentIcon, HeartIcon, WhatsAppIcon } from "@/components/icons";
import { brandColor, initials, timeAgo, whatsappLink } from "@/lib/format";
import type { FeedPost } from "@/lib/types";

const TYPE_LABEL: Record<FeedPost["type"], string | null> = {
  update: null,
  deal: "DEAL",
  new_item: "NEW",
  event: "EVENT",
  reel: "REEL",
};

/**
 * Feed post card from design/Mobile.dc.html. Like, comment, save and Follow
 * become interactive in Phase 2; the WhatsApp button already works.
 */
export function PostCard({ post, now }: { post: FeedPost; now: number }) {
  const color = brandColor(post.business.slug);
  const label = TYPE_LABEL[post.type];

  return (
    <article className="bg-card">
      <div className="flex items-center gap-2.5 px-3.5 py-3">
        <span
          aria-hidden
          className="font-display flex size-[42px] flex-none items-center justify-center rounded-full text-[15px] font-extrabold text-white"
          style={{ background: color }}
        >
          {initials(post.business.name)}
        </span>
        <div className="min-w-0 flex-1">
          {/* Becomes a link to /b/[slug] when the business profile ships (Phase 2) */}
          <span className="block truncate text-[15px] font-bold">{post.business.name}</span>
          <div className="text-xs text-muted">
            {post.neighbourhood.name} · {timeAgo(post.created_at, now)}
          </div>
        </div>
        <button type="button" className="min-h-11 rounded-full bg-ink px-4 text-[13px] font-bold text-white">
          Follow
        </button>
      </div>

      {/* Photo placeholder until post_media uploads exist (Phase 3) */}
      <div className="relative">
        <div
          className="flex h-[340px] items-end p-2.5 text-[11px] font-semibold text-white"
          style={{ background: `color-mix(in srgb, ${color} 75%, black)` }}
        >
          Photo
        </div>
        {label && (
          <span className="absolute left-3 top-3 rounded bg-yellow px-2 py-[3px] text-[11px] font-extrabold tracking-[0.04em]">
            {label}
          </span>
        )}
      </div>

      <p className="mx-3.5 mb-1 mt-2.5 text-sm leading-[1.45]">
        <b>{post.business.name}</b> {post.caption}
      </p>

      <div className="flex items-center px-1.5 pb-1">
        <button type="button" aria-label="Like" className="flex min-h-11 items-center gap-1 px-2 text-[13px] font-semibold text-[#2B2B2B]">
          <HeartIcon width={20} height={20} />
        </button>
        <button type="button" aria-label="Comments" className="flex min-h-11 items-center gap-1 px-2 text-[13px] font-semibold text-[#2B2B2B]">
          <CommentIcon width={20} height={20} />
        </button>
        <button type="button" aria-label="Save" className="flex min-h-11 items-center gap-1 px-2 text-[13px] font-semibold text-[#2B2B2B]">
          <BookmarkIcon width={20} height={20} />
        </button>
        {post.business.whatsapp_number && (
          <a
            href={whatsappLink(post.business.whatsapp_number, `Hi ${post.business.name}, I saw your post on Lagos Local.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto flex min-h-11 items-center gap-1.5 rounded-full bg-whatsapp px-3.5 text-[13px] font-bold text-white"
          >
            <WhatsAppIcon width={16} height={16} />
            Order on WhatsApp
          </a>
        )}
      </div>
    </article>
  );
}
