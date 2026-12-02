import Link from "next/link";
import { PlusIcon } from "@/components/icons";
import { brandColor, initials } from "@/lib/format";
import type { Business } from "@/lib/types";

/** Stories strip under the header (design/Mobile.dc.html). Story viewing arrives in Phase 2. */
export function StoriesRow({ businesses }: { businesses: Business[] }) {
  return (
    <section aria-label="Stories" className="border-b border-line bg-card pb-3 pt-3.5">
      <div className="no-scrollbar flex gap-3 overflow-x-auto px-4">
        <Link href="/post/new" className="flex w-[66px] flex-none flex-col items-center gap-1">
          <span className="flex size-[62px] items-center justify-center rounded-full border-2 border-dashed border-[#9A9890]">
            <PlusIcon strokeWidth={2.2} />
          </span>
          <span className="text-[11px] font-semibold">Your post</span>
        </Link>
        {businesses.map((b) => (
          <div key={b.id} className="flex w-[66px] flex-none flex-col items-center gap-1">
            <span className="flex size-[62px] rounded-full border-[3px] border-yellow p-0.5">
              <span
                aria-hidden
                className="font-display flex flex-1 items-center justify-center rounded-full text-base font-extrabold text-white"
                style={{ background: brandColor(b.slug) }}
              >
                {initials(b.name)}
              </span>
            </span>
            <span className="w-full truncate text-center text-[11px] font-semibold">{b.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
