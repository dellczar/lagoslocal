import { SectionHeader } from "@/components/home/SectionHeader";
import { VideoTile } from "@/components/VideoTile";
import { brandColor, eventDate, whatsappLink } from "@/lib/format";
import type { FeedPost } from "@/lib/types";

/** Upcoming events, soonest first, with a calendar badge. */
export function Events({ events }: { events: FeedPost[] }) {
  if (!events.length) return null;
  return (
    <section aria-labelledby="events" className="pt-6">
      <SectionHeader id="events" title="Events this week" href="/explore" />
      <ul className="no-scrollbar snap-row flex gap-3 overflow-x-auto px-4">
        {events.map((e) => {
          const d = eventDate(e.starts_at!);
          return (
            <li key={e.id} className="w-[270px] flex-none overflow-hidden rounded-2xl border border-line bg-card">
              <VideoTile media={e.media} color={brandColor(e.business.slug)} className="h-[150px]">
                <span className="text-xs font-semibold opacity-90">
                  {e.business.name} · {e.neighbourhood.name}
                </span>
              </VideoTile>
              <div className="flex gap-3 p-3">
                <div className="flex w-12 flex-none flex-col items-center rounded-xl bg-yellow py-1.5 text-ink">
                  <span className="text-[10px] font-extrabold uppercase">{d.weekday}</span>
                  <span className="font-display text-[22px] font-extrabold leading-none">{d.day}</span>
                  <span className="text-[10px] font-bold uppercase">{d.month}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm font-bold leading-snug">{e.caption}</p>
                  <p className="mt-0.5 text-xs text-muted">Starts {d.time}</p>
                </div>
              </div>
              {e.business.whatsapp_number && (
                <a
                  href={whatsappLink(e.business.whatsapp_number, `Hi ${e.business.name}, I'd like to come to your event on ${d.weekday} ${d.day} ${d.month}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mx-3 mb-3 flex min-h-11 items-center justify-center rounded-full bg-whatsapp text-[13px] font-bold text-white"
                >
                  I&apos;m going · WhatsApp
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
