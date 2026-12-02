import { SectionHeader } from "@/components/home/SectionHeader";
import { VideoTile } from "@/components/VideoTile";
import { brandColor, clockLabel, isOpenAt, priceLabel, whatsappLink } from "@/lib/format";
import type { BusinessCard } from "@/lib/types";

/** Ranked list of the highest-rated restaurants. */
export function TopRestaurants({ restaurants, now }: { restaurants: BusinessCard[]; now: number }) {
  if (!restaurants.length) return null;
  return (
    <section aria-labelledby="top-restaurants" className="pt-6">
      <SectionHeader id="top-restaurants" title="Top restaurants" href="/explore" />
      <ol className="mx-4 overflow-hidden rounded-2xl border border-line bg-card">
        {restaurants.map((r, i) => {
          const open = isOpenAt(r.hours, now);
          return (
            <li key={r.id} className="flex items-center gap-3 border-b border-line p-3 last:border-b-0">
              <span aria-hidden className={`font-display w-6 flex-none text-center text-[26px] font-extrabold ${i === 0 ? "text-ink" : "text-muted"}`}>
                {i + 1}
              </span>
              <VideoTile media={r.cover_video_url ? { url: r.cover_video_url, kind: "video" } : null} color={brandColor(r.slug)} showPlay={false} className="size-16 flex-none rounded-xl" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-bold">
                  <span className="sr-only">Number {i + 1}: </span>
                  {r.name}
                </p>
                <p className="text-xs text-muted">
                  <span aria-label={`Rated ${r.rating_avg} out of 5`}>
                    <span aria-hidden className="text-ink">★</span> <b className="text-ink">{r.rating_avg?.toFixed(1)}</b>
                  </span>{" "}
                  ({r.rating_count}) · {r.neighbourhood.name} · {priceLabel(r.price_level)}
                </p>
                {r.hours && (
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold">
                    <span aria-hidden className={`size-2 rounded-full ${open ? "bg-whatsapp" : "bg-line"}`} />
                    {open ? `Open till ${clockLabel(r.hours.close)}` : `Opens ${clockLabel(r.hours.open)}`}
                  </p>
                )}
              </div>
              {r.whatsapp_number && (
                <a
                  href={whatsappLink(r.whatsapp_number, `Hi ${r.name}, I found you on Lagos Local.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${r.name}`}
                  className="flex size-11 flex-none items-center justify-center rounded-full bg-whatsapp text-white"
                >
                  <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /></svg>
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
