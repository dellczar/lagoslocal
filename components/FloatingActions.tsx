import Link from "next/link";
import { BellIcon, SearchIcon } from "@/components/icons";

/** Frosted Search + Notifications buttons that float top right and stay put while the header hides. */
export function FloatingActions() {
  return (
    <div className="floating-actions flex gap-2">
      <Link href="/explore" aria-label="Search" className="glass-button flex size-11 items-center justify-center rounded-full">
        <SearchIcon width={20} height={20} strokeWidth={2.2} />
      </Link>
      <button type="button" aria-label="Notifications" className="glass-button flex size-11 items-center justify-center rounded-full">
        <BellIcon width={20} height={20} strokeWidth={2.2} />
      </button>
    </div>
  );
}
