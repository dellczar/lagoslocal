import Link from "next/link";
import { VideoTile } from "@/components/VideoTile";
import { brandColor } from "@/lib/format";
import type { FeedPost } from "@/lib/types";

/** Big swipeable video highlights at the top of the home page. */
export function HeroReels({ reels }: { reels: FeedPost[] }) {
  if (!reels.length) return null;
  return (
    <section aria-label="Watch now" className="pb-1 pt-3">
      <div className="no-scrollbar snap-row flex gap-2.5 overflow-x-auto px-4">
        {reels.map((r) => (
          <Link key={r.id} href="/reels" className="w-[86%] flex-none">
            <VideoTile media={r.media} color={brandColor(r.business.slug)} className="h-[380px] rounded-2xl">
              <span className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-yellow px-2.5 py-1 text-[11px] font-extrabold tracking-[0.04em] text-ink">
                <svg aria-hidden width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                WATCH NOW
              </span>
              <p className="font-display text-[19px] font-bold leading-tight">{r.caption}</p>
              <p className="mt-1 text-xs font-semibold opacity-85">
                {r.business.name} · {r.neighbourhood.name}
              </p>
            </VideoTile>
          </Link>
        ))}
      </div>
    </section>
  );
}
