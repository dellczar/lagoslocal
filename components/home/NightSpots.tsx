import { SectionHeader } from "@/components/home/SectionHeader";
import { VideoTile } from "@/components/VideoTile";
import { brandColor, clockLabel, isOpenAt, priceLabel } from "@/lib/format";
import type { BusinessCard } from "@/lib/types";

/** Dark section of bars, lounges and night markets with tall video tiles. */
export function NightSpots({ spots, now }: { spots: BusinessCard[]; now: number }) {
  if (!spots.length) return null;
  return (
    <section aria-labelledby="night-spots" className="mt-6 bg-ink pb-5 pt-4">
      <SectionHeader id="night-spots" title="Night spots" href="/explore" dark />
      <ul className="no-scrollbar snap-row flex gap-2.5 overflow-x-auto px-4">
        {spots.map((s) => {
          const open = isOpenAt(s.hours, now);
          return (
            <li key={s.id} className="w-[170px] flex-none">
              <VideoTile media={s.cover_video_url ? { url: s.cover_video_url, kind: "video" } : null} color={brandColor(s.slug)} className="h-[270px] rounded-xl">
                {s.hours && (
                  <span className="mb-1.5 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-2 py-[3px] text-[11px] font-bold text-ink">
                    <span aria-hidden className={`size-2 rounded-full ${open ? "bg-whatsapp" : "bg-muted"}`} />
                    {open ? `Open till ${clockLabel(s.hours.close)}` : `Opens ${clockLabel(s.hours.open)}`}
                  </span>
                )}
                <p className="font-display text-base font-bold leading-tight">{s.name}</p>
                <p className="mt-0.5 text-[11px] opacity-85">
                  <span aria-label={`Rated ${s.rating_avg} out of 5`}>★ {s.rating_avg?.toFixed(1)}</span> · {s.neighbourhood.name} ·{" "}
                  {priceLabel(s.price_level)}
                </p>
              </VideoTile>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
