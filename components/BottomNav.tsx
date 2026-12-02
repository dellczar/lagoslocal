"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeIcon, PlusIcon, ReelsIcon, StarIcon, UserIcon } from "@/components/icons";

const TABS = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/reels", label: "Reels", Icon: ReelsIcon },
  { href: "/play", label: "Play", Icon: StarIcon },
  { href: "/me", label: "Profile", Icon: UserIcon },
] as const;

/** Home · Reels · + (Post) · Play · Profile, pinned above the home bar (.bottom-nav). */
export function BottomNav() {
  const path = usePathname();
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  const tab = ({ href, label, Icon }: (typeof TABS)[number]) => {
    const active = isActive(href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={`flex min-h-11 min-w-14 flex-col items-center justify-center gap-0.5 text-[11px] ${
          active ? "font-extrabold text-ink" : "font-semibold text-muted"
        }`}
      >
        <Icon fill={active ? "currentColor" : "none"} />
        {label}
      </Link>
    );
  };

  return (
    <nav aria-label="Main" className="bottom-nav flex items-center justify-around border-t border-line px-1 pt-1.5">
      {tab(TABS[0])}
      {tab(TABS[1])}
      <Link
        href="/post/new"
        aria-label="Post"
        className="flex size-[54px] items-center justify-center rounded-[18px] border-2 border-ink bg-yellow"
      >
        <PlusIcon width={24} height={24} strokeWidth={2.6} />
      </Link>
      {tab(TABS[2])}
      {tab(TABS[3])}
    </nav>
  );
}
