import Link from "next/link";
import type { ReactNode } from "react";
import { BellIcon, SearchIcon } from "@/components/icons";

/** Yellow sticky header that runs behind the status bar (see .app-header in globals.css). */
export function AppHeader({ title = "Lagos Local", children }: { title?: string; children?: ReactNode }) {
  return (
    <header className="app-header flex flex-col gap-3 px-4 pb-3.5">
      <div className="flex items-center gap-2">
        <Link href="/" className="font-display flex-1 text-[26px] font-extrabold tracking-[-0.03em]">
          {title}
        </Link>
        <Link
          href="/explore"
          aria-label="Search"
          className="flex size-11 items-center justify-center rounded-full bg-black/8"
        >
          <SearchIcon width={20} height={20} strokeWidth={2.2} />
        </Link>
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex size-11 items-center justify-center rounded-full bg-black/8"
        >
          <BellIcon width={20} height={20} strokeWidth={2.2} />
        </button>
      </div>
      {children}
    </header>
  );
}
