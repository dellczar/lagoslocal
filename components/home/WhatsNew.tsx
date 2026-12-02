import { SectionHeader } from "@/components/home/SectionHeader";
import { VideoTile } from "@/components/VideoTile";
import { brandColor, timeAgo, whatsappLink } from "@/lib/format";
import type { FeedPost } from "@/lib/types";

const LABEL: Partial<Record<FeedPost["type"], string>> = { deal: "DEAL", new_item: "NEW" };

/** Latest updates, deals and new items as tall video tiles. */
export function WhatsNew({ posts, now }: { posts: FeedPost[]; now: number }) {
  if (!posts.length) return null;
  return (
    <section aria-labelledby="whats-new" className="pt-5">
      <SectionHeader id="whats-new" title="What's new" href="/explore" />
      <ul className="no-scrollbar snap-row flex gap-2.5 overflow-x-auto px-4">
        {posts.map((p) => (
          <li key={p.id} className="w-[150px] flex-none">
            <VideoTile media={p.media} color={brandColor(p.business.slug)} label={LABEL[p.type]} className="h-[250px] rounded-xl">
              <p className="line-clamp-3 text-[13px] font-bold leading-snug">{p.caption}</p>
              <p className="mt-1 truncate text-[11px] opacity-85">
                {p.business.name} · {timeAgo(p.created_at, now)}
              </p>
            </VideoTile>
            {p.business.whatsapp_number && (
              <a
                href={whatsappLink(p.business.whatsapp_number, `Hi ${p.business.name}, I saw your post on Lagos Local.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 flex min-h-11 items-center justify-center rounded-full bg-whatsapp text-[12px] font-bold text-white"
              >
                {p.type === "deal" ? "Claim on WhatsApp" : "WhatsApp"}
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
